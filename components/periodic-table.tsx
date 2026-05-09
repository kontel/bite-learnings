"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Copy, Check, ExternalLink, Sparkles, MessageSquare, Zap, Brain } from "lucide-react"

type Category = 
  | "system-design"
  | "cloud"
  | "database"
  | "security"
  | "devops"
  | "architecture"
  | "networking"
  | "ai-ml"

interface SubTopic {
  title: string
  description: string
}

interface Element {
  symbol: string
  name: string
  number: number
  category: Category
  description: string
  url?: string
  subTopics: SubTopic[]
}

const categoryColors: Record<Category, { bg: string; border: string; text: string; glow: string }> = {
  "system-design": { 
    bg: "bg-cyan-500/20", 
    border: "border-cyan-500/50", 
    text: "text-cyan-400",
    glow: "shadow-cyan-500/30"
  },
  "cloud": { 
    bg: "bg-emerald-500/20", 
    border: "border-emerald-500/50", 
    text: "text-emerald-400",
    glow: "shadow-emerald-500/30"
  },
  "database": { 
    bg: "bg-orange-500/20", 
    border: "border-orange-500/50", 
    text: "text-orange-400",
    glow: "shadow-orange-500/30"
  },
  "security": { 
    bg: "bg-rose-500/20", 
    border: "border-rose-500/50", 
    text: "text-rose-400",
    glow: "shadow-rose-500/30"
  },
  "devops": { 
    bg: "bg-violet-500/20", 
    border: "border-violet-500/50", 
    text: "text-violet-400",
    glow: "shadow-violet-500/30"
  },
  "architecture": { 
    bg: "bg-blue-500/20", 
    border: "border-blue-500/50", 
    text: "text-blue-400",
    glow: "shadow-blue-500/30"
  },
  "networking": { 
    bg: "bg-amber-500/20", 
    border: "border-amber-500/50", 
    text: "text-amber-400",
    glow: "shadow-amber-500/30"
  },
  "ai-ml": { 
    bg: "bg-pink-500/20", 
    border: "border-pink-500/50", 
    text: "text-pink-400",
    glow: "shadow-pink-500/30"
  },
}

const categoryLabels: Record<Category, string> = {
  "system-design": "System Design",
  "cloud": "Cloud & Infrastructure",
  "database": "Database & Storage",
  "security": "Security & Auth",
  "devops": "DevOps & CI/CD",
  "architecture": "Architecture Patterns",
  "networking": "Networking & Protocols",
  "ai-ml": "AI & Machine Learning",
}

const elements: Element[] = [
  // Row 1 - Core fundamentals
  { 
    symbol: "API", 
    name: "API Design", 
    number: 1, 
    category: "system-design", 
    description: "RESTful APIs, GraphQL, gRPC design principles",
    subTopics: [
      { title: "REST API Best Practices", description: "HTTP methods, status codes, versioning, and resource naming" },
      { title: "GraphQL vs REST", description: "When to use each approach and their trade-offs" },
      { title: "API Authentication", description: "API keys, OAuth tokens, and JWT authentication" },
      { title: "Rate Limiting", description: "Protecting APIs with throttling and quotas" },
      { title: "API Documentation", description: "OpenAPI/Swagger specifications and best practices" },
    ]
  },
  { 
    symbol: "LB", 
    name: "Load Balancer", 
    number: 2, 
    category: "architecture", 
    description: "Distribute traffic across servers",
    subTopics: [
      { title: "Layer 4 vs Layer 7", description: "Transport vs application layer load balancing" },
      { title: "Load Balancing Algorithms", description: "Round robin, least connections, IP hash" },
      { title: "Health Checks", description: "Detecting and routing around failed servers" },
      { title: "SSL Termination", description: "Offloading encryption at the load balancer" },
      { title: "Global Load Balancing", description: "Geographic distribution and DNS-based routing" },
    ]
  },
  { 
    symbol: "Cd", 
    name: "CDN", 
    number: 3, 
    category: "networking", 
    description: "Content Delivery Networks for fast global access",
    subTopics: [
      { title: "Edge Caching", description: "Caching content at edge locations worldwide" },
      { title: "Cache Invalidation", description: "Strategies for updating cached content" },
      { title: "Origin Shield", description: "Protecting origin servers from traffic spikes" },
      { title: "Dynamic vs Static", description: "CDN strategies for different content types" },
      { title: "CDN Security", description: "DDoS protection and WAF integration" },
    ]
  },
  { 
    symbol: "Dx", 
    name: "Docker", 
    number: 4, 
    category: "devops", 
    description: "Containerization platform for apps",
    subTopics: [
      { title: "Dockerfile Best Practices", description: "Multi-stage builds and layer optimization" },
      { title: "Container Networking", description: "Bridge, host, and overlay networks" },
      { title: "Volume Management", description: "Persistent storage for containers" },
      { title: "Docker Compose", description: "Multi-container application orchestration" },
      { title: "Container Security", description: "Image scanning and runtime protection" },
    ]
  },
  { 
    symbol: "Ci", 
    name: "CI/CD", 
    number: 5, 
    category: "devops", 
    description: "Continuous Integration & Deployment pipelines",
    subTopics: [
      { title: "Pipeline Architecture", description: "Stages, jobs, and parallel execution" },
      { title: "Testing Strategies", description: "Unit, integration, and E2E testing in CI" },
      { title: "Deployment Strategies", description: "Blue-green, canary, and rolling deployments" },
      { title: "Infrastructure as Code", description: "Terraform, Pulumi, and CloudFormation" },
      { title: "GitOps", description: "Git-centric deployment workflows" },
    ]
  },
  { 
    symbol: "Gt", 
    name: "Git", 
    number: 6, 
    category: "devops", 
    description: "Version control and collaboration",
    subTopics: [
      { title: "Branching Strategies", description: "Git flow, trunk-based, and feature branches" },
      { title: "Merge vs Rebase", description: "When to use each and their implications" },
      { title: "Git Internals", description: "How Git stores data and tracks changes" },
      { title: "Conflict Resolution", description: "Strategies for handling merge conflicts" },
      { title: "Git Hooks", description: "Automating workflows with pre/post hooks" },
    ]
  },
  
  // Row 2 - Data layer
  { 
    symbol: "Sq", 
    name: "SQL", 
    number: 7, 
    category: "database", 
    description: "Relational database querying",
    subTopics: [
      { title: "Query Optimization", description: "EXPLAIN plans and query performance" },
      { title: "Joins Deep Dive", description: "Inner, outer, cross, and self joins" },
      { title: "Transactions & ACID", description: "Atomicity, consistency, isolation, durability" },
      { title: "Normalization", description: "1NF through BCNF and when to denormalize" },
      { title: "Stored Procedures", description: "Server-side logic and performance benefits" },
    ]
  },
  { 
    symbol: "Ns", 
    name: "NoSQL", 
    number: 8, 
    category: "database", 
    description: "Non-relational database patterns",
    subTopics: [
      { title: "Document Stores", description: "MongoDB, CouchDB, and schema flexibility" },
      { title: "Key-Value Stores", description: "Redis, DynamoDB, and caching patterns" },
      { title: "Column Families", description: "Cassandra, HBase, and wide-column stores" },
      { title: "Graph Databases", description: "Neo4j and relationship-heavy data" },
      { title: "CAP Theorem", description: "Consistency, availability, partition tolerance" },
    ]
  },
  { 
    symbol: "Rd", 
    name: "Redis", 
    number: 9, 
    category: "database", 
    description: "In-memory caching and data store",
    subTopics: [
      { title: "Data Structures", description: "Strings, hashes, lists, sets, sorted sets" },
      { title: "Caching Patterns", description: "Cache-aside, write-through, write-behind" },
      { title: "Pub/Sub Messaging", description: "Real-time messaging with Redis" },
      { title: "Redis Cluster", description: "Horizontal scaling and sharding" },
      { title: "Persistence Options", description: "RDB snapshots vs AOF logs" },
    ]
  },
  { 
    symbol: "Sh", 
    name: "Sharding", 
    number: 10, 
    category: "database", 
    description: "Horizontal database partitioning",
    subTopics: [
      { title: "Sharding Strategies", description: "Hash, range, and directory-based sharding" },
      { title: "Shard Key Selection", description: "Choosing the right partition key" },
      { title: "Cross-Shard Queries", description: "Handling queries across shards" },
      { title: "Rebalancing", description: "Adding shards and redistributing data" },
      { title: "Consistent Hashing", description: "Minimizing data movement when scaling" },
    ]
  },
  { 
    symbol: "Rp", 
    name: "Replication", 
    number: 11, 
    category: "database", 
    description: "Data duplication for reliability",
    subTopics: [
      { title: "Master-Slave", description: "Single write node with read replicas" },
      { title: "Master-Master", description: "Multi-write replication and conflicts" },
      { title: "Synchronous vs Async", description: "Trade-offs in replication lag" },
      { title: "Failover Strategies", description: "Automatic and manual failover" },
      { title: "Consensus Algorithms", description: "Raft, Paxos, and leader election" },
    ]
  },
  { 
    symbol: "Ix", 
    name: "Indexing", 
    number: 12, 
    category: "database", 
    description: "Query optimization techniques",
    subTopics: [
      { title: "B-Tree Indexes", description: "Most common index type and how it works" },
      { title: "Hash Indexes", description: "O(1) lookups for equality queries" },
      { title: "Composite Indexes", description: "Multi-column indexes and column order" },
      { title: "Full-Text Search", description: "Inverted indexes and text search" },
      { title: "Index Maintenance", description: "Rebuilding, analyzing, and monitoring" },
    ]
  },
  { 
    symbol: "Sc", 
    name: "Scaling DB", 
    number: 13, 
    category: "database", 
    description: "7 strategies to scale databases",
    subTopics: [
      { title: "Vertical Scaling", description: "Adding more CPU, RAM, and storage" },
      { title: "Read Replicas", description: "Scaling reads with replica nodes" },
      { title: "Connection Pooling", description: "Efficient database connection management" },
      { title: "Query Caching", description: "Caching query results for performance" },
      { title: "Database Proxies", description: "ProxySQL, PgBouncer, and connection routing" },
    ]
  },
  
  // Row 3 - Cloud & Infra
  { 
    symbol: "Aw", 
    name: "AWS", 
    number: 14, 
    category: "cloud", 
    description: "Amazon Web Services cheat sheet",
    subTopics: [
      { title: "EC2 & Compute", description: "Instance types, auto-scaling, and spot instances" },
      { title: "S3 & Storage", description: "Object storage, lifecycle policies, and classes" },
      { title: "VPC Networking", description: "Subnets, security groups, and NAT gateways" },
      { title: "IAM & Security", description: "Roles, policies, and least privilege" },
      { title: "Lambda & Serverless", description: "Event-driven compute and cold starts" },
    ]
  },
  { 
    symbol: "K8", 
    name: "Kubernetes", 
    number: 15, 
    category: "cloud", 
    description: "Container orchestration platform",
    subTopics: [
      { title: "Pods & Deployments", description: "Basic units and rolling updates" },
      { title: "Services & Networking", description: "ClusterIP, NodePort, LoadBalancer, Ingress" },
      { title: "ConfigMaps & Secrets", description: "Configuration and sensitive data management" },
      { title: "Helm Charts", description: "Package management for Kubernetes" },
      { title: "Operators", description: "Custom controllers for complex applications" },
    ]
  },
  { 
    symbol: "Sv", 
    name: "Serverless", 
    number: 16, 
    category: "cloud", 
    description: "Function-as-a-Service architecture",
    subTopics: [
      { title: "Cold Start Optimization", description: "Reducing latency in serverless functions" },
      { title: "Event Sources", description: "API Gateway, S3, SQS, and event triggers" },
      { title: "Serverless Databases", description: "DynamoDB, Aurora Serverless, and FaunaDB" },
      { title: "Cost Optimization", description: "Pay-per-use pricing and cost control" },
      { title: "Serverless Patterns", description: "Fan-out, choreography, and orchestration" },
    ]
  },
  { 
    symbol: "Mq", 
    name: "Message Queue", 
    number: 17, 
    category: "architecture", 
    description: "Async communication patterns",
    subTopics: [
      { title: "Kafka Deep Dive", description: "Partitions, consumer groups, and offsets" },
      { title: "RabbitMQ Patterns", description: "Exchanges, queues, and routing" },
      { title: "Exactly-Once Delivery", description: "Idempotency and deduplication" },
      { title: "Dead Letter Queues", description: "Handling failed messages" },
      { title: "Event Sourcing", description: "Storing events as the source of truth" },
    ]
  },
  { 
    symbol: "Ms", 
    name: "Microservices", 
    number: 18, 
    category: "architecture", 
    description: "Distributed service architecture",
    subTopics: [
      { title: "Service Discovery", description: "Consul, Eureka, and service mesh" },
      { title: "API Gateway", description: "Routing, auth, and rate limiting" },
      { title: "Inter-Service Communication", description: "Sync vs async, gRPC vs REST" },
      { title: "Data Management", description: "Database per service pattern" },
      { title: "Distributed Tracing", description: "Jaeger, Zipkin, and observability" },
    ]
  },
  { 
    symbol: "Mn", 
    name: "Monolith", 
    number: 19, 
    category: "architecture", 
    description: "Single unified application",
    subTopics: [
      { title: "Modular Monolith", description: "Well-structured monolithic architecture" },
      { title: "When to Use", description: "Benefits of starting with a monolith" },
      { title: "Scaling Monoliths", description: "Horizontal scaling and statelessness" },
      { title: "Monolith to Microservices", description: "Strangler fig pattern and decomposition" },
      { title: "Testing Strategies", description: "Unit, integration, and E2E for monoliths" },
    ]
  },
  
  // Row 4 - Security
  { 
    symbol: "Oa", 
    name: "OAuth 2.0", 
    number: 20, 
    category: "security", 
    description: "Authorization framework explained",
    subTopics: [
      { title: "Grant Types", description: "Authorization code, client credentials, PKCE" },
      { title: "Access & Refresh Tokens", description: "Token lifecycle and rotation" },
      { title: "Scopes & Permissions", description: "Fine-grained access control" },
      { title: "OIDC", description: "OpenID Connect for authentication" },
      { title: "OAuth Security", description: "Common vulnerabilities and mitigations" },
    ]
  },
  { 
    symbol: "Jw", 
    name: "JWT", 
    number: 21, 
    category: "security", 
    description: "JSON Web Tokens for auth",
    subTopics: [
      { title: "JWT Structure", description: "Header, payload, and signature" },
      { title: "Signing Algorithms", description: "HS256, RS256, and key management" },
      { title: "Claims", description: "Standard and custom claims" },
      { title: "Token Validation", description: "Verifying signatures and expiration" },
      { title: "JWT vs Sessions", description: "When to use each approach" },
    ]
  },
  { 
    symbol: "Hs", 
    name: "HTTPS", 
    number: 22, 
    category: "security", 
    description: "Secure HTTP communication",
    subTopics: [
      { title: "TLS Handshake", description: "How secure connections are established" },
      { title: "Certificate Management", description: "CA, certificate chains, and renewal" },
      { title: "HSTS", description: "HTTP Strict Transport Security" },
      { title: "Certificate Pinning", description: "Additional security for mobile apps" },
      { title: "TLS 1.3", description: "Improvements and performance benefits" },
    ]
  },
  { 
    symbol: "Fw", 
    name: "Firewall", 
    number: 23, 
    category: "security", 
    description: "Network security barriers",
    subTopics: [
      { title: "Network Firewalls", description: "Packet filtering and stateful inspection" },
      { title: "Web Application Firewall", description: "Layer 7 protection and rules" },
      { title: "Security Groups", description: "Cloud-native network security" },
      { title: "Zero Trust", description: "Never trust, always verify architecture" },
      { title: "IDS/IPS", description: "Intrusion detection and prevention" },
    ]
  },
  { 
    symbol: "En", 
    name: "Encryption", 
    number: 24, 
    category: "security", 
    description: "Data protection techniques",
    subTopics: [
      { title: "Symmetric Encryption", description: "AES, key management, and use cases" },
      { title: "Asymmetric Encryption", description: "RSA, ECC, and public key infrastructure" },
      { title: "Encryption at Rest", description: "Database and storage encryption" },
      { title: "Encryption in Transit", description: "TLS and secure communication" },
      { title: "Key Management", description: "KMS, HSM, and key rotation" },
    ]
  },
  
  // Row 5 - Networking
  { 
    symbol: "Dn", 
    name: "DNS", 
    number: 25, 
    category: "networking", 
    description: "Domain Name System resolution",
    subTopics: [
      { title: "DNS Resolution", description: "How domain names are resolved to IPs" },
      { title: "Record Types", description: "A, AAAA, CNAME, MX, TXT, and more" },
      { title: "DNS Caching", description: "TTL and cache hierarchy" },
      { title: "DNS Security", description: "DNSSEC and DNS over HTTPS" },
      { title: "DNS Load Balancing", description: "Geographic and weighted routing" },
    ]
  },
  { 
    symbol: "Tc", 
    name: "TCP/IP", 
    number: 26, 
    category: "networking", 
    description: "Network protocol fundamentals",
    subTopics: [
      { title: "TCP Handshake", description: "Three-way handshake and connection state" },
      { title: "TCP vs UDP", description: "When to use each protocol" },
      { title: "IP Addressing", description: "IPv4, IPv6, and subnetting" },
      { title: "Congestion Control", description: "TCP slow start and flow control" },
      { title: "OSI Model", description: "7 layers of network communication" },
    ]
  },
  { 
    symbol: "Ws", 
    name: "WebSocket", 
    number: 27, 
    category: "networking", 
    description: "Real-time bidirectional comms",
    subTopics: [
      { title: "WebSocket Handshake", description: "HTTP upgrade and connection lifecycle" },
      { title: "Message Framing", description: "Binary and text frames" },
      { title: "Scaling WebSockets", description: "Load balancing and sticky sessions" },
      { title: "Heartbeats", description: "Keeping connections alive" },
      { title: "WebSocket vs SSE", description: "Server-Sent Events comparison" },
    ]
  },
  { 
    symbol: "Ht", 
    name: "HTTP", 
    number: 28, 
    category: "networking", 
    description: "Web protocol basics",
    subTopics: [
      { title: "HTTP/2", description: "Multiplexing, server push, and HPACK" },
      { title: "HTTP/3", description: "QUIC protocol and performance benefits" },
      { title: "HTTP Methods", description: "GET, POST, PUT, PATCH, DELETE semantics" },
      { title: "Status Codes", description: "1xx-5xx codes and their meanings" },
      { title: "HTTP Caching", description: "Cache-Control, ETag, and conditional requests" },
    ]
  },
  { 
    symbol: "Np", 
    name: "8 Protocols", 
    number: 29, 
    category: "networking", 
    description: "8 popular network protocols",
    subTopics: [
      { title: "gRPC", description: "High-performance RPC framework" },
      { title: "MQTT", description: "Lightweight IoT messaging protocol" },
      { title: "AMQP", description: "Advanced Message Queuing Protocol" },
      { title: "FTP/SFTP", description: "File transfer protocols" },
      { title: "SMTP", description: "Email delivery protocol" },
    ]
  },
  { 
    symbol: "Se", 
    name: "Search", 
    number: 30, 
    category: "system-design", 
    description: "How search engines work",
    subTopics: [
      { title: "Inverted Index", description: "Core data structure for full-text search" },
      { title: "Elasticsearch", description: "Distributed search and analytics engine" },
      { title: "Ranking Algorithms", description: "TF-IDF, BM25, and relevance scoring" },
      { title: "Fuzzy Search", description: "Handling typos and approximate matching" },
      { title: "Search Optimization", description: "Analyzers, tokenizers, and filters" },
    ]
  },
  
  // Row 6 - System Design Patterns
  { 
    symbol: "Cr", 
    name: "Caching", 
    number: 31, 
    category: "system-design", 
    description: "Data caching strategies",
    subTopics: [
      { title: "Cache Patterns", description: "Cache-aside, write-through, write-back" },
      { title: "Eviction Policies", description: "LRU, LFU, TTL-based expiration" },
      { title: "Cache Invalidation", description: "The two hard problems in CS" },
      { title: "Distributed Caching", description: "Consistent hashing and replication" },
      { title: "Cache Warming", description: "Pre-populating caches for performance" },
    ]
  },
  { 
    symbol: "Rt", 
    name: "Rate Limit", 
    number: 32, 
    category: "system-design", 
    description: "API throttling techniques",
    subTopics: [
      { title: "Token Bucket", description: "Allowing burst traffic with limits" },
      { title: "Sliding Window", description: "Time-window based rate limiting" },
      { title: "Leaky Bucket", description: "Smoothing out traffic spikes" },
      { title: "Distributed Rate Limiting", description: "Rate limiting across multiple servers" },
      { title: "Rate Limit Headers", description: "X-RateLimit headers and client handling" },
    ]
  },
  { 
    symbol: "Cb", 
    name: "Circuit Break", 
    number: 33, 
    category: "system-design", 
    description: "Fault tolerance pattern",
    subTopics: [
      { title: "Circuit States", description: "Closed, open, and half-open states" },
      { title: "Failure Detection", description: "Thresholds and failure counting" },
      { title: "Fallback Strategies", description: "Graceful degradation patterns" },
      { title: "Bulkhead Pattern", description: "Isolating failures between services" },
      { title: "Retry with Backoff", description: "Exponential backoff and jitter" },
    ]
  },
  { 
    symbol: "Sg", 
    name: "Saga Pattern", 
    number: 34, 
    category: "architecture", 
    description: "Distributed transactions",
    subTopics: [
      { title: "Choreography", description: "Event-driven saga coordination" },
      { title: "Orchestration", description: "Centralized saga management" },
      { title: "Compensating Transactions", description: "Rolling back distributed changes" },
      { title: "Saga vs 2PC", description: "Trade-offs with two-phase commit" },
      { title: "Idempotency", description: "Handling retries and duplicates" },
    ]
  },
  { 
    symbol: "Ev", 
    name: "Event Driven", 
    number: 35, 
    category: "architecture", 
    description: "Event-based architecture",
    subTopics: [
      { title: "Event Types", description: "Domain events, integration events, commands" },
      { title: "Event Store", description: "Immutable event log patterns" },
      { title: "Event Replay", description: "Rebuilding state from events" },
      { title: "Event Versioning", description: "Schema evolution and compatibility" },
      { title: "Eventual Consistency", description: "Embracing async data propagation" },
    ]
  },
  { 
    symbol: "Cq", 
    name: "CQRS", 
    number: 36, 
    category: "architecture", 
    description: "Command Query Separation",
    subTopics: [
      { title: "Read/Write Models", description: "Separate models for queries and commands" },
      { title: "Event Sourcing + CQRS", description: "Combining patterns for scalability" },
      { title: "Materialized Views", description: "Pre-computed query results" },
      { title: "Sync Strategies", description: "Keeping read models up to date" },
      { title: "When to Use CQRS", description: "Benefits and added complexity" },
    ]
  },
  
  // Row 7 - AI/ML & Modern
  { 
    symbol: "Gp", 
    name: "ChatGPT", 
    number: 37, 
    category: "ai-ml", 
    description: "How ChatGPT works",
    subTopics: [
      { title: "Transformer Architecture", description: "Self-attention and neural networks" },
      { title: "Training Process", description: "Pre-training and fine-tuning" },
      { title: "RLHF", description: "Reinforcement Learning from Human Feedback" },
      { title: "Prompt Engineering", description: "Effective prompting techniques" },
      { title: "Token Economics", description: "Context windows and token limits" },
    ]
  },
  { 
    symbol: "Ll", 
    name: "LLMs", 
    number: 38, 
    category: "ai-ml", 
    description: "Large Language Models",
    subTopics: [
      { title: "Model Architectures", description: "GPT, BERT, LLaMA, and variants" },
      { title: "Fine-Tuning", description: "Adapting models to specific tasks" },
      { title: "RAG", description: "Retrieval Augmented Generation" },
      { title: "Inference Optimization", description: "Quantization and model distillation" },
      { title: "LLM APIs", description: "OpenAI, Anthropic, and model providers" },
    ]
  },
  { 
    symbol: "Vc", 
    name: "Vector DB", 
    number: 39, 
    category: "ai-ml", 
    description: "Embeddings and similarity",
    subTopics: [
      { title: "Embeddings", description: "Converting data to vector representations" },
      { title: "Similarity Search", description: "Cosine similarity and distance metrics" },
      { title: "Vector Indexes", description: "HNSW, IVF, and approximate search" },
      { title: "Popular Databases", description: "Pinecone, Weaviate, Milvus, pgvector" },
      { title: "Use Cases", description: "Semantic search, recommendations, RAG" },
    ]
  },
  { 
    symbol: "Py", 
    name: "Deploy", 
    number: 40, 
    category: "devops", 
    description: "How companies ship code",
    subTopics: [
      { title: "Blue-Green Deployment", description: "Zero-downtime with environment swap" },
      { title: "Canary Releases", description: "Gradual rollout to subset of users" },
      { title: "Feature Flags", description: "Decoupling deployment from release" },
      { title: "Rollback Strategies", description: "Quick recovery from failed deploys" },
      { title: "Progressive Delivery", description: "Modern deployment practices" },
    ]
  },
  { 
    symbol: "Cp", 
    name: "Code Principles", 
    number: 41, 
    category: "system-design", 
    description: "10 coding principles",
    subTopics: [
      { title: "SOLID Principles", description: "Single responsibility to dependency inversion" },
      { title: "DRY & KISS", description: "Don't repeat yourself, keep it simple" },
      { title: "Clean Code", description: "Readable, maintainable code practices" },
      { title: "Design Patterns", description: "Factory, singleton, observer, and more" },
      { title: "Code Reviews", description: "Effective review practices and feedback" },
    ]
  },
  { 
    symbol: "Sp", 
    name: "System Perf", 
    number: 42, 
    category: "system-design", 
    description: "Performance optimization",
    subTopics: [
      { title: "Profiling", description: "Identifying performance bottlenecks" },
      { title: "Latency vs Throughput", description: "Understanding performance metrics" },
      { title: "Database Optimization", description: "Query tuning and connection pooling" },
      { title: "Async Processing", description: "Background jobs and queues" },
      { title: "Caching Strategies", description: "Multi-level caching for performance" },
    ]
  },
]

function generatePrompt(element: Element): string {
  const subTopicsList = element.subTopics.map((st, i) => `${i + 1}. ${st.title}`).join('\n')
  
  return `You are a senior software engineer and system design expert. I want to deeply understand "${element.name}" in the context of ${categoryLabels[element.category]}.

## Topic Overview
${element.description}

## Sub-topics to Cover
${subTopicsList}

## Instructions
Please provide a comprehensive explanation covering:

1. **Core Concepts**: Explain the fundamental concepts of ${element.name} in simple terms, then progressively add complexity.

2. **How It Works**: Provide a detailed technical breakdown with diagrams described in text (use ASCII art if helpful).

3. **Real-World Examples**: Give 2-3 concrete examples from companies like Netflix, Uber, or Amazon showing how they implement this.

4. **Best Practices**: List the top 5-7 best practices with explanations.

5. **Common Pitfalls**: What mistakes do engineers commonly make? How to avoid them?

6. **Trade-offs**: What are the key trade-offs to consider when implementing ${element.name}?

7. **Code Examples**: Provide practical code snippets in TypeScript/JavaScript where applicable.

8. **Interview Questions**: Include 3-5 system design interview questions related to this topic with brief answer outlines.

9. **Further Reading**: Suggest resources for deeper learning (papers, books, articles).

Please structure your response with clear headings and use bullet points for readability. Include specific numbers and metrics where relevant (e.g., "Redis can handle 100k+ ops/sec").`
}

interface LLMProvider {
  name: string
  icon: React.ReactNode
  color: string
  getUrl: (prompt: string) => string
}

const llmProviders: LLMProvider[] = [
  {
    name: "Claude",
    icon: <Sparkles className="w-4 h-4" />,
    color: "bg-orange-500/20 border-orange-500/50 text-orange-400 hover:bg-orange-500/30",
    getUrl: (prompt: string) => `https://claude.ai/new?q=${encodeURIComponent(prompt)}`
  },
  {
    name: "ChatGPT",
    icon: <MessageSquare className="w-4 h-4" />,
    color: "bg-emerald-500/20 border-emerald-500/50 text-emerald-400 hover:bg-emerald-500/30",
    getUrl: (prompt: string) => `https://chat.openai.com/?q=${encodeURIComponent(prompt)}`
  },
  {
    name: "Grok",
    icon: <Zap className="w-4 h-4" />,
    color: "bg-blue-500/20 border-blue-500/50 text-blue-400 hover:bg-blue-500/30",
    getUrl: (prompt: string) => `https://grok.x.ai/?q=${encodeURIComponent(prompt)}`
  },
  {
    name: "Gemini",
    icon: <Brain className="w-4 h-4" />,
    color: "bg-violet-500/20 border-violet-500/50 text-violet-400 hover:bg-violet-500/30",
    getUrl: (prompt: string) => `https://gemini.google.com/app?q=${encodeURIComponent(prompt)}`
  },
]

function ElementDialog({ 
  element, 
  open, 
  onOpenChange 
}: { 
  element: Element | null
  open: boolean
  onOpenChange: (open: boolean) => void 
}) {
  const [copied, setCopied] = useState(false)
  const [selectedSubTopic, setSelectedSubTopic] = useState<number | null>(null)
  
  if (!element) return null
  
  const colors = categoryColors[element.category]
  const prompt = generatePrompt(element)
  
  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(prompt)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className={cn(
        "max-w-3xl max-h-[90vh] overflow-y-auto",
        "bg-card/95 backdrop-blur-xl border-2",
        colors.border
      )}>
        <DialogHeader>
          <div className="flex items-start gap-4">
            <div className={cn(
              "w-16 h-16 rounded-xl flex items-center justify-center border-2 text-2xl font-bold font-mono shrink-0",
              colors.bg,
              colors.border,
              colors.text
            )}>
              {element.symbol}
            </div>
            <div className="flex-1 min-w-0">
              <DialogTitle className="text-2xl font-bold text-foreground">
                {element.name}
              </DialogTitle>
              <DialogDescription className={cn("text-sm font-medium mt-1", colors.text)}>
                {categoryLabels[element.category]}
              </DialogDescription>
              <p className="text-sm text-muted-foreground mt-2">
                {element.description}
              </p>
            </div>
          </div>
        </DialogHeader>

        {/* Sub-topics Grid */}
        <div className="mt-6">
          <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
            <span className={cn("w-2 h-2 rounded-full", colors.bg, colors.border, "border")} />
            Explore Sub-topics
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {element.subTopics.map((subTopic, index) => (
              <button
                key={index}
                onClick={() => setSelectedSubTopic(selectedSubTopic === index ? null : index)}
                className={cn(
                  "p-3 rounded-lg border text-left transition-all",
                  selectedSubTopic === index
                    ? cn(colors.bg, colors.border, "shadow-lg", colors.glow)
                    : "bg-secondary/50 border-border hover:border-foreground/30"
                )}
              >
                <div className="flex items-start gap-2">
                  <span className={cn(
                    "text-xs font-mono px-1.5 py-0.5 rounded shrink-0",
                    colors.bg, colors.text
                  )}>
                    {(index + 1).toString().padStart(2, '0')}
                  </span>
                  <div className="min-w-0">
                    <h4 className="text-sm font-medium text-foreground truncate">
                      {subTopic.title}
                    </h4>
                    <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">
                      {subTopic.description}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* LLM Prompt Section */}
        <div className="mt-6 pt-6 border-t border-border">
          <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-primary" />
            Deep Dive with AI
          </h3>
          <p className="text-xs text-muted-foreground mb-4">
            Use this comprehensive prompt to explore this topic in depth with your favorite LLM.
          </p>

          {/* Prompt Preview */}
          <div className="relative group">
            <div className="bg-secondary/50 rounded-lg p-4 border border-border max-h-40 overflow-y-auto">
              <pre className="text-xs text-muted-foreground whitespace-pre-wrap font-mono">
                {prompt.slice(0, 500)}...
              </pre>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={copyToClipboard}
              className="absolute top-2 right-2 h-8 gap-2"
            >
              {copied ? (
                <>
                  <Check className="w-3 h-3" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="w-3 h-3" />
                  Copy Prompt
                </>
              )}
            </Button>
          </div>

          {/* LLM Provider Buttons */}
          <div className="mt-4 flex flex-wrap gap-2">
            {llmProviders.map((provider) => (
              <a
                key={provider.name}
                href={provider.getUrl(prompt)}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "inline-flex items-center gap-2 px-4 py-2 rounded-lg border text-sm font-medium transition-all",
                  provider.color
                )}
              >
                {provider.icon}
                Open in {provider.name}
                <ExternalLink className="w-3 h-3 opacity-60" />
              </a>
            ))}
          </div>
        </div>

        {/* ByteByteGo Link */}
        <div className="mt-6 pt-6 border-t border-border">
          <a
            href={`https://bytebytego.com/guides/`}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "flex items-center justify-center gap-2 w-full py-3 rounded-lg border-2 transition-all",
              colors.bg, colors.border, colors.text,
              "hover:scale-[1.02]"
            )}
          >
            <span className="font-mono font-bold">Bb</span>
            View on ByteByteGo
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </DialogContent>
    </Dialog>
  )
}

function ElementCard({ 
  element, 
  isSelected,
  onHover,
  onLeave,
  onClick
}: { 
  element: Element
  isSelected: boolean
  onHover: () => void
  onLeave: () => void
  onClick: () => void
}) {
  const colors = categoryColors[element.category]
  
  return (
    <button
      onClick={onClick}
      className={cn(
        "group relative aspect-square w-full flex flex-col items-center justify-center p-1 md:p-2 rounded-lg border-2 transition-all duration-300 cursor-pointer",
        colors.bg,
        colors.border,
        isSelected 
          ? cn("scale-110 z-10 shadow-lg", colors.glow) 
          : "hover:scale-105 hover:z-10"
      )}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
    >
      <span className="absolute top-0.5 left-1 md:top-1 md:left-1.5 text-[8px] md:text-[10px] text-muted-foreground font-mono">
        {element.number}
      </span>
      <span className={cn(
        "text-lg md:text-2xl lg:text-3xl font-bold font-mono transition-all",
        colors.text,
        "group-hover:scale-110"
      )}>
        {element.symbol}
      </span>
      <span className="text-[7px] md:text-[9px] lg:text-xs text-foreground/80 text-center leading-tight mt-0.5 line-clamp-1">
        {element.name}
      </span>
    </button>
  )
}

function Legend() {
  return (
    <div className="flex flex-wrap justify-center gap-2 md:gap-4 mt-6 md:mt-8">
      {(Object.keys(categoryColors) as Category[]).map((category) => {
        const colors = categoryColors[category]
        return (
          <div key={category} className="flex items-center gap-1.5 md:gap-2">
            <div className={cn(
              "w-3 h-3 md:w-4 md:h-4 rounded-sm border-2",
              colors.bg,
              colors.border
            )} />
            <span className="text-xs md:text-sm text-muted-foreground">
              {categoryLabels[category]}
            </span>
          </div>
        )
      })}
    </div>
  )
}

export function PeriodicTable() {
  const [hoveredElement, setHoveredElement] = useState<Element | null>(null)
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null)
  const [dialogElement, setDialogElement] = useState<Element | null>(null)
  const [dialogOpen, setDialogOpen] = useState(false)

  // Organize elements into a periodic table layout
  const rows = [
    elements.slice(0, 6),   // Row 1: 6 elements
    elements.slice(6, 13),  // Row 2: 7 elements
    elements.slice(13, 19), // Row 3: 6 elements
    elements.slice(19, 24), // Row 4: 5 elements
    elements.slice(24, 30), // Row 5: 6 elements
    elements.slice(30, 36), // Row 6: 6 elements
    elements.slice(36, 42), // Row 7: 6 elements
  ]

  const handleElementClick = (element: Element) => {
    setDialogElement(element)
    setDialogOpen(true)
  }

  return (
    <div className="w-full max-w-7xl mx-auto px-4">
      {/* Header */}
      <div className="text-center mb-8 md:mb-12">
        <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 rounded-full bg-primary/10 border border-primary/30">
          <span className="text-sm md:text-base font-mono text-primary">Bb</span>
          <span className="text-xs md:text-sm text-muted-foreground">ByteByteGo</span>
        </div>
        <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-foreground mb-3 text-balance">
          Periodic Table of
          <span className="block text-primary">Byte-Sized Learning</span>
        </h1>
        <p className="text-sm md:text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
          Succinct graphical explanations to engineering topics. Click any element to explore in depth.
        </p>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap justify-center gap-2 mb-6 md:mb-8">
        <button
          onClick={() => setSelectedCategory(null)}
          className={cn(
            "px-3 py-1.5 rounded-full text-xs md:text-sm font-medium transition-all border",
            selectedCategory === null
              ? "bg-foreground text-background border-foreground"
              : "bg-transparent text-foreground/70 border-border hover:border-foreground/50"
          )}
        >
          All
        </button>
        {(Object.keys(categoryColors) as Category[]).map((category) => {
          const colors = categoryColors[category]
          return (
            <button
              key={category}
              onClick={() => setSelectedCategory(category === selectedCategory ? null : category)}
              className={cn(
                "px-3 py-1.5 rounded-full text-xs md:text-sm font-medium transition-all border",
                selectedCategory === category
                  ? cn(colors.bg, colors.border, colors.text)
                  : "bg-transparent text-foreground/70 border-border hover:border-foreground/50"
              )}
            >
              {categoryLabels[category]}
            </button>
          )
        })}
      </div>

      {/* Periodic Table Grid */}
      <div className="relative">
        <div className="space-y-1 md:space-y-2">
          {rows.map((row, rowIndex) => (
            <div 
              key={rowIndex} 
              className="flex justify-center gap-1 md:gap-2"
            >
              {row.map((element) => {
                const isFiltered = selectedCategory !== null && element.category !== selectedCategory
                return (
                  <div 
                    key={element.number}
                    className={cn(
                      "w-[45px] h-[45px] md:w-[70px] md:h-[70px] lg:w-[90px] lg:h-[90px] transition-all duration-300",
                      isFiltered ? "opacity-20 scale-95" : "opacity-100"
                    )}
                  >
                    <ElementCard 
                      element={element}
                      isSelected={hoveredElement?.number === element.number}
                      onHover={() => setHoveredElement(element)}
                      onLeave={() => setHoveredElement(null)}
                      onClick={() => handleElementClick(element)}
                    />
                  </div>
                )
              })}
            </div>
          ))}
        </div>

        {/* Hover Info Panel */}
        <div 
          className={cn(
            "fixed bottom-4 left-1/2 -translate-x-1/2 md:absolute md:bottom-auto md:top-1/2 md:right-4 md:left-auto md:translate-x-0 md:-translate-y-1/2",
            "w-[90vw] max-w-[280px] md:w-64 p-4 rounded-xl",
            "bg-card/95 backdrop-blur-sm border-2 border-border shadow-xl",
            "transition-all duration-300",
            hoveredElement ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
          )}
        >
          {hoveredElement && (
            <>
              <div className="flex items-start gap-3 mb-3">
                <div className={cn(
                  "w-12 h-12 rounded-lg flex items-center justify-center border-2 text-xl font-bold font-mono",
                  categoryColors[hoveredElement.category].bg,
                  categoryColors[hoveredElement.category].border,
                  categoryColors[hoveredElement.category].text
                )}>
                  {hoveredElement.symbol}
                </div>
                <div>
                  <h3 className="text-base font-semibold text-foreground">
                    {hoveredElement.name}
                  </h3>
                  <span className={cn(
                    "text-xs font-medium",
                    categoryColors[hoveredElement.category].text
                  )}>
                    {categoryLabels[hoveredElement.category]}
                  </span>
                </div>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {hoveredElement.description}
              </p>
              <div className="mt-3 pt-3 border-t border-border flex items-center gap-2">
                <span className="text-xs text-primary font-medium">
                  Click to explore {hoveredElement.subTopics.length} sub-topics
                </span>
                <Sparkles className="w-3 h-3 text-primary" />
              </div>
            </>
          )}
        </div>
      </div>

      {/* Legend */}
      <Legend />

      {/* Footer Stats */}
      <div className="flex flex-wrap justify-center gap-6 md:gap-12 mt-8 md:mt-12 pt-8 border-t border-border">
        <div className="text-center">
          <div className="text-2xl md:text-3xl font-bold text-foreground">{elements.length}</div>
          <div className="text-xs md:text-sm text-muted-foreground">Elements</div>
        </div>
        <div className="text-center">
          <div className="text-2xl md:text-3xl font-bold text-foreground">{Object.keys(categoryColors).length}</div>
          <div className="text-xs md:text-sm text-muted-foreground">Categories</div>
        </div>
        <div className="text-center">
          <div className="text-2xl md:text-3xl font-bold text-primary">1M+</div>
          <div className="text-xs md:text-sm text-muted-foreground">Developers</div>
        </div>
        <div className="text-center">
          <div className="text-2xl md:text-3xl font-bold text-foreground">82K+</div>
          <div className="text-xs md:text-sm text-muted-foreground">GitHub Stars</div>
        </div>
      </div>

      {/* Element Dialog */}
      <ElementDialog 
        element={dialogElement} 
        open={dialogOpen} 
        onOpenChange={setDialogOpen} 
      />
    </div>
  )
}
