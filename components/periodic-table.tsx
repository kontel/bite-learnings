"use client"

import { useState, useEffect, useCallback } from "react"
import { cn } from "@/lib/utils"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Copy, Check, ExternalLink, Sparkles, MessageSquare, Zap, Brain, Flame, BookOpen, Target, Clock } from "lucide-react"

type Category = 
  | "system-design"
  | "cloud"
  | "database"
  | "security"
  | "devops"
  | "architecture"
  | "networking"
  | "ai-ml"

type Difficulty = "beginner" | "intermediate" | "advanced"

interface SubTopic {
  title: string
  description: string
}

interface RoadmapData {
  difficulty: Difficulty
  estimatedHours: number
  prerequisites: string[]
  roadmapUrl?: string
}

interface Element {
  symbol: string
  name: string
  number: number
  category: Category
  description: string
  url?: string
  subTopics: SubTopic[]
  roadmap: RoadmapData
}

const categoryColors: Record<Category, { bg: string; border: string; text: string; glow: string; solid: string }> = {
  "system-design": { 
    bg: "bg-cyan-500/20", 
    border: "border-cyan-500/50", 
    text: "text-cyan-400",
    glow: "shadow-cyan-500/30",
    solid: "bg-cyan-500"
  },
  "cloud": { 
    bg: "bg-emerald-500/20", 
    border: "border-emerald-500/50", 
    text: "text-emerald-400",
    glow: "shadow-emerald-500/30",
    solid: "bg-emerald-500"
  },
  "database": { 
    bg: "bg-orange-500/20", 
    border: "border-orange-500/50", 
    text: "text-orange-400",
    glow: "shadow-orange-500/30",
    solid: "bg-orange-500"
  },
  "security": { 
    bg: "bg-rose-500/20", 
    border: "border-rose-500/50", 
    text: "text-rose-400",
    glow: "shadow-rose-500/30",
    solid: "bg-rose-500"
  },
  "devops": { 
    bg: "bg-violet-500/20", 
    border: "border-violet-500/50", 
    text: "text-violet-400",
    glow: "shadow-violet-500/30",
    solid: "bg-violet-500"
  },
  "architecture": { 
    bg: "bg-blue-500/20", 
    border: "border-blue-500/50", 
    text: "text-blue-400",
    glow: "shadow-blue-500/30",
    solid: "bg-blue-500"
  },
  "networking": { 
    bg: "bg-amber-500/20", 
    border: "border-amber-500/50", 
    text: "text-amber-400",
    glow: "shadow-amber-500/30",
    solid: "bg-amber-500"
  },
  "ai-ml": { 
    bg: "bg-pink-500/20", 
    border: "border-pink-500/50", 
    text: "text-pink-400",
    glow: "shadow-pink-500/30",
    solid: "bg-pink-500"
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

const difficultyConfig: Record<Difficulty, { label: string; color: string; icon: string }> = {
  beginner: { label: "Beginner", color: "text-emerald-400 bg-emerald-500/20", icon: "1" },
  intermediate: { label: "Intermediate", color: "text-amber-400 bg-amber-500/20", icon: "2" },
  advanced: { label: "Advanced", color: "text-rose-400 bg-rose-500/20", icon: "3" },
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
    ],
    roadmap: {
      difficulty: "beginner",
      estimatedHours: 20,
      prerequisites: ["HTTP Basics", "JSON"],
      roadmapUrl: "https://roadmap.sh/backend"
    }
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
    ],
    roadmap: {
      difficulty: "intermediate",
      estimatedHours: 15,
      prerequisites: ["Networking Basics", "DNS"],
      roadmapUrl: "https://roadmap.sh/system-design"
    }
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
    ],
    roadmap: {
      difficulty: "intermediate",
      estimatedHours: 12,
      prerequisites: ["HTTP", "Caching Basics"],
      roadmapUrl: "https://roadmap.sh/system-design"
    }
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
    ],
    roadmap: {
      difficulty: "beginner",
      estimatedHours: 25,
      prerequisites: ["Linux Basics", "Command Line"],
      roadmapUrl: "https://roadmap.sh/docker"
    }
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
    ],
    roadmap: {
      difficulty: "intermediate",
      estimatedHours: 30,
      prerequisites: ["Git", "Docker", "Testing"],
      roadmapUrl: "https://roadmap.sh/devops"
    }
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
    ],
    roadmap: {
      difficulty: "beginner",
      estimatedHours: 15,
      prerequisites: ["Command Line"],
      roadmapUrl: "https://roadmap.sh/git-github"
    }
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
    ],
    roadmap: {
      difficulty: "beginner",
      estimatedHours: 40,
      prerequisites: ["Basic Programming"],
      roadmapUrl: "https://roadmap.sh/sql"
    }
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
    ],
    roadmap: {
      difficulty: "intermediate",
      estimatedHours: 25,
      prerequisites: ["SQL Basics", "Data Modeling"],
      roadmapUrl: "https://roadmap.sh/mongodb"
    }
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
    ],
    roadmap: {
      difficulty: "intermediate",
      estimatedHours: 20,
      prerequisites: ["Caching Concepts", "NoSQL Basics"],
      roadmapUrl: "https://roadmap.sh/redis"
    }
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
    ],
    roadmap: {
      difficulty: "advanced",
      estimatedHours: 15,
      prerequisites: ["Database Design", "Distributed Systems"],
      roadmapUrl: "https://roadmap.sh/system-design"
    }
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
    ],
    roadmap: {
      difficulty: "advanced",
      estimatedHours: 20,
      prerequisites: ["Database Basics", "Networking"],
      roadmapUrl: "https://roadmap.sh/system-design"
    }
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
    ],
    roadmap: {
      difficulty: "intermediate",
      estimatedHours: 15,
      prerequisites: ["SQL", "Query Basics"],
      roadmapUrl: "https://roadmap.sh/postgresql-dba"
    }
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
    ],
    roadmap: {
      difficulty: "advanced",
      estimatedHours: 25,
      prerequisites: ["Database Administration", "Performance Tuning"],
      roadmapUrl: "https://roadmap.sh/system-design"
    }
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
    ],
    roadmap: {
      difficulty: "intermediate",
      estimatedHours: 60,
      prerequisites: ["Linux", "Networking Basics"],
      roadmapUrl: "https://roadmap.sh/aws"
    }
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
    ],
    roadmap: {
      difficulty: "advanced",
      estimatedHours: 50,
      prerequisites: ["Docker", "Networking", "Linux"],
      roadmapUrl: "https://roadmap.sh/kubernetes"
    }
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
    ],
    roadmap: {
      difficulty: "intermediate",
      estimatedHours: 25,
      prerequisites: ["Cloud Basics", "API Design"],
      roadmapUrl: "https://roadmap.sh/backend"
    }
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
    ],
    roadmap: {
      difficulty: "intermediate",
      estimatedHours: 30,
      prerequisites: ["Distributed Systems Basics"],
      roadmapUrl: "https://roadmap.sh/system-design"
    }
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
    ],
    roadmap: {
      difficulty: "advanced",
      estimatedHours: 40,
      prerequisites: ["API Design", "Docker", "Message Queues"],
      roadmapUrl: "https://roadmap.sh/backend"
    }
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
    ],
    roadmap: {
      difficulty: "beginner",
      estimatedHours: 20,
      prerequisites: ["Basic Architecture"],
      roadmapUrl: "https://roadmap.sh/software-architect"
    }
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
    ],
    roadmap: {
      difficulty: "intermediate",
      estimatedHours: 20,
      prerequisites: ["HTTP", "Security Basics"],
      roadmapUrl: "https://roadmap.sh/backend"
    }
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
    ],
    roadmap: {
      difficulty: "beginner",
      estimatedHours: 10,
      prerequisites: ["Authentication Basics"],
      roadmapUrl: "https://roadmap.sh/backend"
    }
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
    ],
    roadmap: {
      difficulty: "intermediate",
      estimatedHours: 15,
      prerequisites: ["HTTP", "Networking"],
      roadmapUrl: "https://roadmap.sh/cyber-security"
    }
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
    ],
    roadmap: {
      difficulty: "intermediate",
      estimatedHours: 20,
      prerequisites: ["Networking", "Security Basics"],
      roadmapUrl: "https://roadmap.sh/cyber-security"
    }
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
    ],
    roadmap: {
      difficulty: "intermediate",
      estimatedHours: 25,
      prerequisites: ["Security Fundamentals"],
      roadmapUrl: "https://roadmap.sh/cyber-security"
    }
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
    ],
    roadmap: {
      difficulty: "beginner",
      estimatedHours: 10,
      prerequisites: ["Networking Basics"],
      roadmapUrl: "https://roadmap.sh/devops"
    }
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
    ],
    roadmap: {
      difficulty: "beginner",
      estimatedHours: 20,
      prerequisites: [],
      roadmapUrl: "https://roadmap.sh/computer-science"
    }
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
    ],
    roadmap: {
      difficulty: "intermediate",
      estimatedHours: 15,
      prerequisites: ["HTTP", "TCP/IP"],
      roadmapUrl: "https://roadmap.sh/backend"
    }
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
    ],
    roadmap: {
      difficulty: "beginner",
      estimatedHours: 15,
      prerequisites: ["TCP/IP Basics"],
      roadmapUrl: "https://roadmap.sh/frontend"
    }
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
    ],
    roadmap: {
      difficulty: "intermediate",
      estimatedHours: 25,
      prerequisites: ["HTTP", "TCP/IP"],
      roadmapUrl: "https://roadmap.sh/backend"
    }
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
    ],
    roadmap: {
      difficulty: "intermediate",
      estimatedHours: 30,
      prerequisites: ["Data Structures", "Databases"],
      roadmapUrl: "https://roadmap.sh/system-design"
    }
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
    ],
    roadmap: {
      difficulty: "intermediate",
      estimatedHours: 20,
      prerequisites: ["Redis", "Database Basics"],
      roadmapUrl: "https://roadmap.sh/system-design"
    }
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
    ],
    roadmap: {
      difficulty: "intermediate",
      estimatedHours: 15,
      prerequisites: ["API Design", "Redis"],
      roadmapUrl: "https://roadmap.sh/system-design"
    }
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
    ],
    roadmap: {
      difficulty: "advanced",
      estimatedHours: 15,
      prerequisites: ["Microservices", "Distributed Systems"],
      roadmapUrl: "https://roadmap.sh/system-design"
    }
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
    ],
    roadmap: {
      difficulty: "advanced",
      estimatedHours: 20,
      prerequisites: ["Microservices", "Message Queues", "Transactions"],
      roadmapUrl: "https://roadmap.sh/software-architect"
    }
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
    ],
    roadmap: {
      difficulty: "advanced",
      estimatedHours: 25,
      prerequisites: ["Message Queues", "Domain Driven Design"],
      roadmapUrl: "https://roadmap.sh/software-architect"
    }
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
    ],
    roadmap: {
      difficulty: "advanced",
      estimatedHours: 20,
      prerequisites: ["Event Driven", "Database Design"],
      roadmapUrl: "https://roadmap.sh/software-architect"
    }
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
    ],
    roadmap: {
      difficulty: "intermediate",
      estimatedHours: 20,
      prerequisites: ["ML Basics", "Neural Networks"],
      roadmapUrl: "https://roadmap.sh/ai-engineer"
    }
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
    ],
    roadmap: {
      difficulty: "advanced",
      estimatedHours: 40,
      prerequisites: ["Deep Learning", "NLP"],
      roadmapUrl: "https://roadmap.sh/ai-engineer"
    }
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
    ],
    roadmap: {
      difficulty: "intermediate",
      estimatedHours: 20,
      prerequisites: ["ML Basics", "Database Concepts"],
      roadmapUrl: "https://roadmap.sh/ai-engineer"
    }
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
    ],
    roadmap: {
      difficulty: "intermediate",
      estimatedHours: 25,
      prerequisites: ["CI/CD", "Docker"],
      roadmapUrl: "https://roadmap.sh/devops"
    }
  },
  { 
    symbol: "Cp", 
    name: "Code Principles", 
    number: 41, 
    category: "system-design", 
    description: "10 coding principles",
    subTopics: [
      { title: "SOLID Principles", description: "Single responsibility to dependency inversion" },
      { title: "DRY & KISS", description: "Don&apos;t repeat yourself, keep it simple" },
      { title: "Clean Code", description: "Readable, maintainable code practices" },
      { title: "Design Patterns", description: "Factory, singleton, observer, and more" },
      { title: "Code Reviews", description: "Effective review practices and feedback" },
    ],
    roadmap: {
      difficulty: "beginner",
      estimatedHours: 30,
      prerequisites: ["Basic Programming"],
      roadmapUrl: "https://roadmap.sh/software-design-architecture"
    }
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
    ],
    roadmap: {
      difficulty: "advanced",
      estimatedHours: 35,
      prerequisites: ["System Design", "Databases", "Networking"],
      roadmapUrl: "https://roadmap.sh/system-design"
    }
  },
]

// Heatmap storage key
const HEATMAP_STORAGE_KEY = "periodic-table-heatmap"

interface HeatmapData {
  [elementNumber: number]: {
    visits: number
    lastVisited: string
  }
}

function useHeatmap() {
  const [heatmapData, setHeatmapData] = useState<HeatmapData>({})

  useEffect(() => {
    const stored = localStorage.getItem(HEATMAP_STORAGE_KEY)
    if (stored) {
      setHeatmapData(JSON.parse(stored))
    }
  }, [])

  const recordVisit = useCallback((elementNumber: number) => {
    setHeatmapData((prev) => {
      const updated = {
        ...prev,
        [elementNumber]: {
          visits: (prev[elementNumber]?.visits || 0) + 1,
          lastVisited: new Date().toISOString(),
        },
      }
      localStorage.setItem(HEATMAP_STORAGE_KEY, JSON.stringify(updated))
      return updated
    })
  }, [])

  const getHeatLevel = useCallback((elementNumber: number): number => {
    const visits = heatmapData[elementNumber]?.visits || 0
    if (visits === 0) return 0
    if (visits <= 2) return 1
    if (visits <= 5) return 2
    if (visits <= 10) return 3
    return 4
  }, [heatmapData])

  return { heatmapData, recordVisit, getHeatLevel }
}

function generatePrompt(element: Element, selectedSubTopic?: SubTopic): string {
  const subTopicsList = element.subTopics.map((st, i) => `${i + 1}. ${st.title}`).join('\n')
  
  const focusSection = selectedSubTopic 
    ? `\n## Focus Area\nPlease pay special attention to: "${selectedSubTopic.title}" - ${selectedSubTopic.description}\n`
    : ''
  
  return `You are a senior software engineer and system design expert. I want to deeply understand "${element.name}" in the context of ${categoryLabels[element.category]}.

## Topic Overview
${element.description}

## Learning Context (from roadmap.sh)
- Difficulty Level: ${difficultyConfig[element.roadmap.difficulty].label}
- Estimated Learning Time: ${element.roadmap.estimatedHours} hours
- Prerequisites: ${element.roadmap.prerequisites.length > 0 ? element.roadmap.prerequisites.join(', ') : 'None'}

## Sub-topics to Cover
${subTopicsList}
${focusSection}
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

function HeatmapIndicator({ level }: { level: number }) {
  if (level === 0) return null
  
  const flames = Array(level).fill(0)
  
  return (
    <div className="absolute -top-1 -right-1 flex items-center gap-px z-10">
      {flames.map((_, i) => (
        <Flame 
          key={i} 
          className={cn(
            "w-2.5 h-2.5 md:w-3 md:h-3",
            level === 1 && "text-amber-400/70",
            level === 2 && "text-orange-400/80",
            level === 3 && "text-orange-500/90",
            level === 4 && "text-rose-500",
          )}
          fill="currentColor"
        />
      ))}
    </div>
  )
}

function ElementDialog({ 
  element, 
  open, 
  onOpenChange,
  onVisit
}: { 
  element: Element | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onVisit: (elementNumber: number) => void
}) {
  const [copied, setCopied] = useState(false)
  const [selectedSubTopic, setSelectedSubTopic] = useState<number | null>(null)
  
  useEffect(() => {
    if (open && element) {
      onVisit(element.number)
    }
  }, [open, element, onVisit])
  
  if (!element) return null
  
  const colors = categoryColors[element.category]
  const difficulty = difficultyConfig[element.roadmap.difficulty]
  const selectedSub = selectedSubTopic !== null ? element.subTopics[selectedSubTopic] : undefined
  const prompt = generatePrompt(element, selectedSub)
  
  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(prompt)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className={cn(
        "w-[95vw] max-w-3xl max-h-[90vh] overflow-y-auto p-4 md:p-6",
        "bg-card/95 backdrop-blur-xl border-2",
        colors.border
      )}>
        <DialogHeader>
          <div className="flex flex-col sm:flex-row items-start gap-3 sm:gap-4">
            <div className={cn(
              "w-14 h-14 sm:w-16 sm:h-16 rounded-xl flex items-center justify-center border-2 text-xl sm:text-2xl font-bold font-mono shrink-0",
              colors.bg,
              colors.border,
              colors.text
            )}>
              {element.symbol}
            </div>
            <div className="flex-1 min-w-0 w-full">
              <DialogTitle className="text-xl sm:text-2xl font-bold text-foreground">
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

        {/* Roadmap.sh Data */}
        <div className="mt-4 sm:mt-6 grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
          <div className={cn("p-2 sm:p-3 rounded-lg border", difficulty.color, "border-current/30")}>
            <div className="flex items-center gap-1.5 mb-1">
              <Target className="w-3 h-3 sm:w-4 sm:h-4" />
              <span className="text-[10px] sm:text-xs font-medium">Difficulty</span>
            </div>
            <span className="text-xs sm:text-sm font-bold">{difficulty.label}</span>
          </div>
          <div className="p-2 sm:p-3 rounded-lg border bg-blue-500/20 border-blue-500/30 text-blue-400">
            <div className="flex items-center gap-1.5 mb-1">
              <Clock className="w-3 h-3 sm:w-4 sm:h-4" />
              <span className="text-[10px] sm:text-xs font-medium">Est. Time</span>
            </div>
            <span className="text-xs sm:text-sm font-bold">{element.roadmap.estimatedHours}h</span>
          </div>
          <div className="col-span-2 p-2 sm:p-3 rounded-lg border bg-violet-500/20 border-violet-500/30 text-violet-400">
            <div className="flex items-center gap-1.5 mb-1">
              <BookOpen className="w-3 h-3 sm:w-4 sm:h-4" />
              <span className="text-[10px] sm:text-xs font-medium">Prerequisites</span>
            </div>
            <span className="text-xs sm:text-sm font-medium">
              {element.roadmap.prerequisites.length > 0 
                ? element.roadmap.prerequisites.join(', ')
                : 'None - Start here!'
              }
            </span>
          </div>
        </div>

        {/* Sub-topics Grid */}
        <div className="mt-4 sm:mt-6">
          <h3 className="text-sm font-semibold text-foreground mb-2 sm:mb-3 flex items-center gap-2">
            <span className={cn("w-2 h-2 rounded-full", colors.bg, colors.border, "border")} />
            Explore Sub-topics
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {element.subTopics.map((subTopic, index) => (
              <button
                key={index}
                onClick={() => setSelectedSubTopic(selectedSubTopic === index ? null : index)}
                className={cn(
                  "p-2.5 sm:p-3 rounded-lg border text-left transition-all",
                  selectedSubTopic === index
                    ? cn(colors.bg, colors.border, "shadow-lg", colors.glow)
                    : "bg-secondary/50 border-border hover:border-foreground/30"
                )}
              >
                <div className="flex items-start gap-2">
                  <span className={cn(
                    "text-[10px] sm:text-xs font-mono px-1.5 py-0.5 rounded shrink-0",
                    colors.bg, colors.text
                  )}>
                    {(index + 1).toString().padStart(2, '0')}
                  </span>
                  <div className="min-w-0">
                    <h4 className="text-xs sm:text-sm font-medium text-foreground line-clamp-1">
                      {subTopic.title}
                    </h4>
                    <p className="text-[10px] sm:text-xs text-muted-foreground mt-0.5 line-clamp-2">
                      {subTopic.description}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* LLM Prompt Section */}
        <div className="mt-4 sm:mt-6 pt-4 sm:pt-6 border-t border-border">
          <h3 className="text-sm font-semibold text-foreground mb-2 sm:mb-3 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-primary" />
            Deep Dive with AI
            {selectedSubTopic !== null && (
              <span className={cn("text-xs px-2 py-0.5 rounded", colors.bg, colors.text)}>
                Focused on: {element.subTopics[selectedSubTopic].title}
              </span>
            )}
          </h3>
          <p className="text-xs text-muted-foreground mb-3 sm:mb-4">
            Use this comprehensive prompt to explore this topic in depth with your favorite LLM.
          </p>

          {/* Prompt Preview */}
          <div className="relative group">
            <div className="bg-secondary/50 rounded-lg p-3 sm:p-4 border border-border max-h-32 sm:max-h-40 overflow-y-auto">
              <pre className="text-[10px] sm:text-xs text-muted-foreground whitespace-pre-wrap font-mono">
                {prompt.slice(0, 400)}...
              </pre>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={copyToClipboard}
              className="absolute top-2 right-2 h-7 sm:h-8 gap-1.5 sm:gap-2 text-xs"
            >
              {copied ? (
                <>
                  <Check className="w-3 h-3" />
                  <span className="hidden sm:inline">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3 h-3" />
                  <span className="hidden sm:inline">Copy Prompt</span>
                </>
              )}
            </Button>
          </div>

          {/* LLM Provider Buttons */}
          <div className="mt-3 sm:mt-4 grid grid-cols-2 sm:flex sm:flex-wrap gap-2">
            {llmProviders.map((provider) => (
              <a
                key={provider.name}
                href={provider.getUrl(prompt)}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-lg border text-xs sm:text-sm font-medium transition-all",
                  provider.color
                )}
              >
                {provider.icon}
                <span className="hidden xs:inline">Open in</span> {provider.name}
                <ExternalLink className="w-3 h-3 opacity-60 hidden sm:block" />
              </a>
            ))}
          </div>
        </div>

        {/* External Links */}
        <div className="mt-4 sm:mt-6 pt-4 sm:pt-6 border-t border-border grid grid-cols-1 sm:grid-cols-2 gap-2">
          <a
            href={`https://bytebytego.com/guides/`}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "flex items-center justify-center gap-2 w-full py-2.5 sm:py-3 rounded-lg border-2 transition-all text-sm",
              colors.bg, colors.border, colors.text,
              "hover:scale-[1.02]"
            )}
          >
            <span className="font-mono font-bold">Bb</span>
            ByteByteGo
            <ExternalLink className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </a>
          {element.roadmap.roadmapUrl && (
            <a
              href={element.roadmap.roadmapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-2.5 sm:py-3 rounded-lg border-2 transition-all text-sm bg-emerald-500/20 border-emerald-500/50 text-emerald-400 hover:scale-[1.02]"
            >
              <BookOpen className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              roadmap.sh
              <ExternalLink className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </a>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}

function ElementCard({ 
  element, 
  isSelected,
  heatLevel,
  onHover,
  onLeave,
  onClick
}: { 
  element: Element
  isSelected: boolean
  heatLevel: number
  onHover: () => void
  onLeave: () => void
  onClick: () => void
}) {
  const colors = categoryColors[element.category]
  const difficulty = difficultyConfig[element.roadmap.difficulty]
  
  return (
    <button
      onClick={onClick}
      className={cn(
        "group relative w-full h-full flex flex-col items-center justify-center p-1 sm:p-1.5 md:p-2 rounded-md sm:rounded-lg border-2 transition-all duration-300 cursor-pointer",
        colors.bg,
        colors.border,
        isSelected 
          ? cn("scale-105 sm:scale-110 z-10 shadow-lg", colors.glow) 
          : "hover:scale-105 hover:z-10"
      )}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
    >
      {/* Heatmap indicator */}
      <HeatmapIndicator level={heatLevel} />
      
      {/* Element number */}
      <span className="absolute top-0.5 left-0.5 sm:top-1 sm:left-1 text-[6px] sm:text-[8px] md:text-[10px] text-muted-foreground font-mono">
        {element.number}
      </span>
      
      {/* Difficulty indicator */}
      <span className={cn(
        "absolute top-0.5 right-0.5 sm:top-1 sm:right-1 w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full",
        element.roadmap.difficulty === "beginner" && "bg-emerald-400",
        element.roadmap.difficulty === "intermediate" && "bg-amber-400",
        element.roadmap.difficulty === "advanced" && "bg-rose-400",
      )} title={difficulty.label} />
      
      {/* Symbol */}
      <span className={cn(
        "text-sm sm:text-lg md:text-2xl lg:text-3xl font-bold font-mono transition-all leading-none",
        colors.text,
        "group-hover:scale-110"
      )}>
        {element.symbol}
      </span>
      
      {/* Name */}
      <span className="text-[5px] sm:text-[7px] md:text-[9px] lg:text-xs text-foreground/80 text-center leading-tight mt-0.5 line-clamp-1 px-0.5">
        {element.name}
      </span>
    </button>
  )
}

function Legend() {
  return (
    <div className="flex flex-wrap justify-center gap-x-3 gap-y-2 sm:gap-x-4 sm:gap-y-3 mt-6 sm:mt-8">
      {(Object.keys(categoryColors) as Category[]).map((category) => {
        const colors = categoryColors[category]
        return (
          <div key={category} className="flex items-center gap-1 sm:gap-1.5">
            <div className={cn(
              "w-2.5 h-2.5 sm:w-3 sm:h-3 md:w-4 md:h-4 rounded-sm border",
              colors.bg,
              colors.border
            )} />
            <span className="text-[10px] sm:text-xs md:text-sm text-muted-foreground">
              {categoryLabels[category]}
            </span>
          </div>
        )
      })}
    </div>
  )
}

function DifficultyLegend() {
  return (
    <div className="flex flex-wrap justify-center gap-x-3 gap-y-2 sm:gap-x-4 mt-3 sm:mt-4">
      {(Object.keys(difficultyConfig) as Difficulty[]).map((diff) => {
        const config = difficultyConfig[diff]
        return (
          <div key={diff} className="flex items-center gap-1 sm:gap-1.5">
            <div className={cn(
              "w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full",
              diff === "beginner" && "bg-emerald-400",
              diff === "intermediate" && "bg-amber-400",
              diff === "advanced" && "bg-rose-400",
            )} />
            <span className="text-[10px] sm:text-xs text-muted-foreground">
              {config.label}
            </span>
          </div>
        )
      })}
      <div className="flex items-center gap-1 sm:gap-1.5">
        <Flame className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-orange-400" fill="currentColor" />
        <span className="text-[10px] sm:text-xs text-muted-foreground">
          Visit count
        </span>
      </div>
    </div>
  )
}

export function PeriodicTable() {
  const [hoveredElement, setHoveredElement] = useState<Element | null>(null)
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null)
  const [dialogElement, setDialogElement] = useState<Element | null>(null)
  const [dialogOpen, setDialogOpen] = useState(false)
  const { recordVisit, getHeatLevel } = useHeatmap()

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
    <div className="w-full max-w-7xl mx-auto px-2 sm:px-4">
      {/* Header */}
      <div className="text-center mb-6 sm:mb-8 md:mb-12">
        <div className="inline-flex items-center gap-2 mb-3 sm:mb-4 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-primary/10 border border-primary/30">
          <span className="text-xs sm:text-sm md:text-base font-mono text-primary">Bb</span>
          <span className="text-[10px] sm:text-xs md:text-sm text-muted-foreground">ByteByteGo + roadmap.sh</span>
        </div>
        <h1 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold text-foreground mb-2 sm:mb-3 text-balance">
          Periodic Table of
          <span className="block text-primary">Byte-Sized Learning</span>
        </h1>
        <p className="text-xs sm:text-sm md:text-lg text-muted-foreground max-w-2xl mx-auto text-pretty px-4">
          Succinct graphical explanations to engineering topics. Click any element to explore in depth.
        </p>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2 mb-4 sm:mb-6 md:mb-8 px-2">
        <button
          onClick={() => setSelectedCategory(null)}
          className={cn(
            "px-2 sm:px-3 py-1 sm:py-1.5 rounded-full text-[10px] sm:text-xs md:text-sm font-medium transition-all border",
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
                "px-2 sm:px-3 py-1 sm:py-1.5 rounded-full text-[10px] sm:text-xs md:text-sm font-medium transition-all border",
                selectedCategory === category
                  ? cn(colors.bg, colors.border, colors.text)
                  : "bg-transparent text-foreground/70 border-border hover:border-foreground/50"
              )}
            >
              <span className="hidden sm:inline">{categoryLabels[category]}</span>
              <span className="sm:hidden">{categoryLabels[category].split(' ')[0]}</span>
            </button>
          )
        })}
      </div>

      {/* Periodic Table Grid */}
      <div className="relative">
        <div className="flex flex-col gap-1 sm:gap-1.5 md:gap-2">
          {rows.map((row, rowIndex) => (
            <div 
              key={rowIndex} 
              className="grid justify-center gap-1 sm:gap-1.5 md:gap-2"
              style={{
                gridTemplateColumns: `repeat(${row.length}, minmax(0, 1fr))`,
                maxWidth: `${row.length * 90 + (row.length - 1) * 8}px`,
                margin: '0 auto'
              }}
            >
              {row.map((element) => {
                const isFiltered = selectedCategory !== null && element.category !== selectedCategory
                return (
                  <div 
                    key={element.number}
                    className={cn(
                      "aspect-square w-[42px] sm:w-[55px] md:w-[70px] lg:w-[85px] transition-all duration-300",
                      isFiltered ? "opacity-20 scale-95" : "opacity-100"
                    )}
                  >
                    <ElementCard 
                      element={element}
                      isSelected={hoveredElement?.number === element.number}
                      heatLevel={getHeatLevel(element.number)}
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

        {/* Hover Info Panel - Hidden on mobile, shown on md+ */}
        <div 
          className={cn(
            "hidden md:block absolute top-1/2 right-0 -translate-y-1/2",
            "w-56 lg:w-64 p-3 lg:p-4 rounded-xl",
            "bg-card/95 backdrop-blur-sm border-2 border-border shadow-xl",
            "transition-all duration-300",
            hoveredElement ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4 pointer-events-none"
          )}
        >
          {hoveredElement && (
            <>
              <div className="flex items-start gap-2 lg:gap-3 mb-2 lg:mb-3">
                <div className={cn(
                  "w-10 h-10 lg:w-12 lg:h-12 rounded-lg flex items-center justify-center border-2 text-base lg:text-xl font-bold font-mono",
                  categoryColors[hoveredElement.category].bg,
                  categoryColors[hoveredElement.category].border,
                  categoryColors[hoveredElement.category].text
                )}>
                  {hoveredElement.symbol}
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm lg:text-base font-semibold text-foreground truncate">
                    {hoveredElement.name}
                  </h3>
                  <span className={cn(
                    "text-[10px] lg:text-xs font-medium",
                    categoryColors[hoveredElement.category].text
                  )}>
                    {categoryLabels[hoveredElement.category]}
                  </span>
                </div>
              </div>
              <p className="text-xs lg:text-sm text-muted-foreground leading-relaxed line-clamp-2">
                {hoveredElement.description}
              </p>
              <div className="mt-2 lg:mt-3 pt-2 lg:pt-3 border-t border-border">
                <div className="flex items-center justify-between text-[10px] lg:text-xs">
                  <span className={cn(
                    "px-1.5 py-0.5 rounded",
                    difficultyConfig[hoveredElement.roadmap.difficulty].color
                  )}>
                    {difficultyConfig[hoveredElement.roadmap.difficulty].label}
                  </span>
                  <span className="text-muted-foreground">
                    {hoveredElement.roadmap.estimatedHours}h to learn
                  </span>
                </div>
              </div>
              <div className="mt-2 flex items-center gap-1.5">
                <span className="text-[10px] lg:text-xs text-primary font-medium">
                  Click to explore {hoveredElement.subTopics.length} sub-topics
                </span>
                <Sparkles className="w-2.5 h-2.5 lg:w-3 lg:h-3 text-primary" />
              </div>
            </>
          )}
        </div>
      </div>

      {/* Legend */}
      <Legend />
      <DifficultyLegend />

      {/* Footer Stats */}
      <div className="flex flex-wrap justify-center gap-4 sm:gap-6 md:gap-12 mt-6 sm:mt-8 md:mt-12 pt-6 sm:pt-8 border-t border-border">
        <div className="text-center">
          <div className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground">{elements.length}</div>
          <div className="text-[10px] sm:text-xs md:text-sm text-muted-foreground">Elements</div>
        </div>
        <div className="text-center">
          <div className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground">{Object.keys(categoryColors).length}</div>
          <div className="text-[10px] sm:text-xs md:text-sm text-muted-foreground">Categories</div>
        </div>
        <div className="text-center">
          <div className="text-xl sm:text-2xl md:text-3xl font-bold text-primary">1M+</div>
          <div className="text-[10px] sm:text-xs md:text-sm text-muted-foreground">Developers</div>
        </div>
        <div className="text-center">
          <div className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground">82K+</div>
          <div className="text-[10px] sm:text-xs md:text-sm text-muted-foreground">GitHub Stars</div>
        </div>
      </div>

      {/* Element Dialog */}
      <ElementDialog 
        element={dialogElement} 
        open={dialogOpen} 
        onOpenChange={setDialogOpen}
        onVisit={recordVisit}
      />
    </div>
  )
}
