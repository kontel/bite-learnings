"use client"

import { useState, useEffect, useCallback, useMemo } from "react"
import { cn } from "@/lib/utils"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Copy, Check, ExternalLink, Sparkles, MessageSquare, Zap, Brain, Flame, BookOpen, Target, Clock, TrendingUp, Calendar, ArrowUpDown, Grid3X3, BarChart3 } from "lucide-react"

type Category = 
  | "system-design"
  | "cloud"
  | "database"
  | "security"
  | "devops"
  | "architecture"
  | "networking"
  | "ai-ml"
  | "frontend"
  | "backend"

type Difficulty = "beginner" | "intermediate" | "advanced"

type SortMode = "default" | "most-visited" | "recently-visited" | "least-visited" | "difficulty"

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
  "frontend": { 
    bg: "bg-sky-500/20", 
    border: "border-sky-500/50", 
    text: "text-sky-400",
    glow: "shadow-sky-500/30",
    solid: "bg-sky-500"
  },
  "backend": { 
    bg: "bg-indigo-500/20", 
    border: "border-indigo-500/50", 
    text: "text-indigo-400",
    glow: "shadow-indigo-500/30",
    solid: "bg-indigo-500"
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
  "frontend": "Frontend",
  "backend": "Backend",
}

const difficultyConfig: Record<Difficulty, { label: string; color: string; icon: string; order: number }> = {
  beginner: { label: "Beginner", color: "text-emerald-400 bg-emerald-500/20", icon: "1", order: 1 },
  intermediate: { label: "Intermediate", color: "text-amber-400 bg-amber-500/20", icon: "2", order: 2 },
  advanced: { label: "Advanced", color: "text-rose-400 bg-rose-500/20", icon: "3", order: 3 },
}

const elements: Element[] = [
  // System Design fundamentals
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
  
  // Database topics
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
  
  // Cloud & Infrastructure
  { 
    symbol: "Aw", 
    name: "AWS", 
    number: 13, 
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
    number: 14, 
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
    number: 15, 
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
    number: 16, 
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
    number: 17, 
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
    number: 18, 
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
  
  // Security
  { 
    symbol: "Oa", 
    name: "OAuth 2.0", 
    number: 19, 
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
    number: 20, 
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
    number: 21, 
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
    number: 22, 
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
    number: 23, 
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
  
  // Networking
  { 
    symbol: "Dn", 
    name: "DNS", 
    number: 24, 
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
    number: 25, 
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
    number: 26, 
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
    number: 27, 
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
    number: 28, 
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
  
  // System Design Patterns
  { 
    symbol: "Se", 
    name: "Search", 
    number: 29, 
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
  { 
    symbol: "Cr", 
    name: "Caching", 
    number: 30, 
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
    number: 31, 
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
    number: 32, 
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
    number: 33, 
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
    number: 34, 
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
    number: 35, 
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
  
  // AI/ML topics
  { 
    symbol: "Gp", 
    name: "ChatGPT", 
    number: 36, 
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
    number: 37, 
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
    number: 38, 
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
    symbol: "Ag", 
    name: "AI Agents", 
    number: 39, 
    category: "ai-ml", 
    description: "Autonomous AI systems",
    subTopics: [
      { title: "Agent Architecture", description: "Planning, reasoning, and action loops" },
      { title: "Tool Usage", description: "Function calling and API integration" },
      { title: "Memory Systems", description: "Short and long-term memory patterns" },
      { title: "Multi-Agent Systems", description: "Agent collaboration and orchestration" },
      { title: "Safety & Guardrails", description: "Controlling agent behavior" },
    ],
    roadmap: {
      difficulty: "advanced",
      estimatedHours: 30,
      prerequisites: ["LLMs", "Prompt Engineering"],
      roadmapUrl: "https://roadmap.sh/ai-engineer"
    }
  },
  
  // Frontend topics (from roadmap.sh)
  { 
    symbol: "Re", 
    name: "React", 
    number: 40, 
    category: "frontend", 
    description: "Component-based UI library",
    subTopics: [
      { title: "Hooks Deep Dive", description: "useState, useEffect, useContext, and custom hooks" },
      { title: "Component Patterns", description: "HOCs, render props, compound components" },
      { title: "State Management", description: "Context, Redux, Zustand, and Jotai" },
      { title: "Performance", description: "Memoization, lazy loading, and Suspense" },
      { title: "Server Components", description: "React Server Components and streaming" },
    ],
    roadmap: {
      difficulty: "intermediate",
      estimatedHours: 50,
      prerequisites: ["JavaScript", "HTML/CSS"],
      roadmapUrl: "https://roadmap.sh/react"
    }
  },
  { 
    symbol: "Ts", 
    name: "TypeScript", 
    number: 41, 
    category: "frontend", 
    description: "Typed JavaScript superset",
    subTopics: [
      { title: "Type System", description: "Basic and advanced types" },
      { title: "Generics", description: "Type parameters and constraints" },
      { title: "Utility Types", description: "Partial, Pick, Omit, and custom utilities" },
      { title: "Type Guards", description: "Narrowing and discriminated unions" },
      { title: "Declaration Files", description: "Creating and using .d.ts files" },
    ],
    roadmap: {
      difficulty: "intermediate",
      estimatedHours: 35,
      prerequisites: ["JavaScript"],
      roadmapUrl: "https://roadmap.sh/typescript"
    }
  },
  { 
    symbol: "Nx", 
    name: "Next.js", 
    number: 42, 
    category: "frontend", 
    description: "React framework for production",
    subTopics: [
      { title: "App Router", description: "File-based routing and layouts" },
      { title: "Data Fetching", description: "Server actions and caching strategies" },
      { title: "Rendering Modes", description: "SSR, SSG, ISR, and streaming" },
      { title: "Middleware", description: "Edge functions and request handling" },
      { title: "Optimization", description: "Image, font, and script optimization" },
    ],
    roadmap: {
      difficulty: "intermediate",
      estimatedHours: 40,
      prerequisites: ["React", "Node.js"],
      roadmapUrl: "https://roadmap.sh/react"
    }
  },
  { 
    symbol: "Tw", 
    name: "Tailwind", 
    number: 43, 
    category: "frontend", 
    description: "Utility-first CSS framework",
    subTopics: [
      { title: "Utility Classes", description: "Layout, spacing, typography, and colors" },
      { title: "Responsive Design", description: "Breakpoints and mobile-first approach" },
      { title: "Customization", description: "Theme configuration and plugins" },
      { title: "Component Patterns", description: "Extracting and composing utilities" },
      { title: "Dark Mode", description: "Theme switching and color schemes" },
    ],
    roadmap: {
      difficulty: "beginner",
      estimatedHours: 15,
      prerequisites: ["CSS Basics"],
      roadmapUrl: "https://roadmap.sh/frontend"
    }
  },
  
  // Backend topics (from roadmap.sh)
  { 
    symbol: "No", 
    name: "Node.js", 
    number: 44, 
    category: "backend", 
    description: "JavaScript runtime environment",
    subTopics: [
      { title: "Event Loop", description: "Understanding the async execution model" },
      { title: "Streams", description: "Processing data in chunks" },
      { title: "Modules", description: "CommonJS and ES modules" },
      { title: "Worker Threads", description: "Parallel processing in Node" },
      { title: "Performance", description: "Profiling and optimization techniques" },
    ],
    roadmap: {
      difficulty: "intermediate",
      estimatedHours: 45,
      prerequisites: ["JavaScript"],
      roadmapUrl: "https://roadmap.sh/nodejs"
    }
  },
  { 
    symbol: "Py", 
    name: "Python", 
    number: 45, 
    category: "backend", 
    description: "Versatile programming language",
    subTopics: [
      { title: "Async Programming", description: "asyncio and concurrent execution" },
      { title: "Web Frameworks", description: "Django, FastAPI, and Flask" },
      { title: "Type Hints", description: "Static typing with mypy" },
      { title: "Package Management", description: "pip, poetry, and virtual environments" },
      { title: "Testing", description: "pytest and test-driven development" },
    ],
    roadmap: {
      difficulty: "beginner",
      estimatedHours: 50,
      prerequisites: ["Basic Programming"],
      roadmapUrl: "https://roadmap.sh/python"
    }
  },
  { 
    symbol: "Go", 
    name: "Golang", 
    number: 46, 
    category: "backend", 
    description: "Fast, concurrent language",
    subTopics: [
      { title: "Goroutines", description: "Lightweight concurrency primitives" },
      { title: "Channels", description: "Communication between goroutines" },
      { title: "Interfaces", description: "Implicit interface implementation" },
      { title: "Error Handling", description: "Explicit error handling patterns" },
      { title: "Standard Library", description: "HTTP, encoding, and testing" },
    ],
    roadmap: {
      difficulty: "intermediate",
      estimatedHours: 40,
      prerequisites: ["Basic Programming"],
      roadmapUrl: "https://roadmap.sh/golang"
    }
  },
  { 
    symbol: "Rs", 
    name: "Rust", 
    number: 47, 
    category: "backend", 
    description: "Memory-safe systems language",
    subTopics: [
      { title: "Ownership", description: "Borrow checker and memory safety" },
      { title: "Lifetimes", description: "Reference validity and scoping" },
      { title: "Traits", description: "Shared behavior and generics" },
      { title: "Error Handling", description: "Result, Option, and the ? operator" },
      { title: "Async Rust", description: "Tokio and async/await" },
    ],
    roadmap: {
      difficulty: "advanced",
      estimatedHours: 60,
      prerequisites: ["Systems Programming"],
      roadmapUrl: "https://roadmap.sh/rust"
    }
  },
  
  // DevOps & Deployment
  { 
    symbol: "Py", 
    name: "Deploy", 
    number: 48, 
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
    symbol: "Ob", 
    name: "Observability", 
    number: 49, 
    category: "devops", 
    description: "Monitoring and debugging",
    subTopics: [
      { title: "Logging", description: "Structured logging and log aggregation" },
      { title: "Metrics", description: "Prometheus, Grafana, and dashboards" },
      { title: "Tracing", description: "Distributed tracing with OpenTelemetry" },
      { title: "Alerting", description: "Alert rules and incident response" },
      { title: "APM", description: "Application Performance Monitoring" },
    ],
    roadmap: {
      difficulty: "intermediate",
      estimatedHours: 30,
      prerequisites: ["Cloud Basics", "Microservices"],
      roadmapUrl: "https://roadmap.sh/devops"
    }
  },
  { 
    symbol: "Tf", 
    name: "Terraform", 
    number: 50, 
    category: "devops", 
    description: "Infrastructure as Code",
    subTopics: [
      { title: "HCL Syntax", description: "HashiCorp Configuration Language" },
      { title: "State Management", description: "Remote state and locking" },
      { title: "Modules", description: "Reusable infrastructure components" },
      { title: "Providers", description: "AWS, GCP, Azure, and more" },
      { title: "Best Practices", description: "Workspaces, environments, and CI/CD" },
    ],
    roadmap: {
      difficulty: "intermediate",
      estimatedHours: 35,
      prerequisites: ["Cloud Basics", "Linux"],
      roadmapUrl: "https://roadmap.sh/devops"
    }
  },
  
  // System Design Core
  { 
    symbol: "Cp", 
    name: "Code Principles", 
    number: 51, 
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
    number: 52, 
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
  { 
    symbol: "Ds", 
    name: "Data Structures", 
    number: 53, 
    category: "system-design", 
    description: "Essential data structures",
    subTopics: [
      { title: "Arrays & Linked Lists", description: "Sequential and linked storage" },
      { title: "Trees & Graphs", description: "Hierarchical and networked data" },
      { title: "Hash Tables", description: "O(1) lookups and collision handling" },
      { title: "Heaps & Queues", description: "Priority queues and FIFO structures" },
      { title: "Tries", description: "Prefix trees for string operations" },
    ],
    roadmap: {
      difficulty: "beginner",
      estimatedHours: 40,
      prerequisites: ["Basic Programming"],
      roadmapUrl: "https://roadmap.sh/datastructures-and-algorithms"
    }
  },
  { 
    symbol: "Al", 
    name: "Algorithms", 
    number: 54, 
    category: "system-design", 
    description: "Core algorithm patterns",
    subTopics: [
      { title: "Sorting", description: "Quicksort, mergesort, and comparisons" },
      { title: "Searching", description: "Binary search and variations" },
      { title: "Dynamic Programming", description: "Memoization and tabulation" },
      { title: "Graph Algorithms", description: "BFS, DFS, Dijkstra, and more" },
      { title: "Big O Notation", description: "Time and space complexity analysis" },
    ],
    roadmap: {
      difficulty: "intermediate",
      estimatedHours: 50,
      prerequisites: ["Data Structures"],
      roadmapUrl: "https://roadmap.sh/datastructures-and-algorithms"
    }
  },
  
  // Additional advanced topics
  { 
    symbol: "Gc", 
    name: "GCP", 
    number: 55, 
    category: "cloud", 
    description: "Google Cloud Platform",
    subTopics: [
      { title: "Compute Engine", description: "VMs, managed instance groups" },
      { title: "Cloud Functions", description: "Serverless event-driven compute" },
      { title: "BigQuery", description: "Serverless data warehouse" },
      { title: "Cloud Run", description: "Containerized serverless" },
      { title: "GKE", description: "Managed Kubernetes" },
    ],
    roadmap: {
      difficulty: "intermediate",
      estimatedHours: 50,
      prerequisites: ["Linux", "Networking"],
      roadmapUrl: "https://roadmap.sh/devops"
    }
  },
  { 
    symbol: "Az", 
    name: "Azure", 
    number: 56, 
    category: "cloud", 
    description: "Microsoft Azure cloud",
    subTopics: [
      { title: "Azure VMs", description: "Virtual machines and scale sets" },
      { title: "Azure Functions", description: "Serverless compute" },
      { title: "Azure DevOps", description: "CI/CD pipelines and repos" },
      { title: "Cosmos DB", description: "Multi-model global database" },
      { title: "AKS", description: "Azure Kubernetes Service" },
    ],
    roadmap: {
      difficulty: "intermediate",
      estimatedHours: 50,
      prerequisites: ["Linux", "Networking"],
      roadmapUrl: "https://roadmap.sh/devops"
    }
  },
  { 
    symbol: "Pg", 
    name: "PostgreSQL", 
    number: 57, 
    category: "database", 
    description: "Advanced SQL database",
    subTopics: [
      { title: "JSONB", description: "Native JSON storage and querying" },
      { title: "Extensions", description: "PostGIS, pg_trgm, and more" },
      { title: "Partitioning", description: "Table partitioning strategies" },
      { title: "Replication", description: "Streaming and logical replication" },
      { title: "Performance Tuning", description: "Query optimization and vacuuming" },
    ],
    roadmap: {
      difficulty: "intermediate",
      estimatedHours: 40,
      prerequisites: ["SQL"],
      roadmapUrl: "https://roadmap.sh/postgresql-dba"
    }
  },
  { 
    symbol: "Ml", 
    name: "ML Ops", 
    number: 58, 
    category: "ai-ml", 
    description: "ML in production",
    subTopics: [
      { title: "Model Deployment", description: "Serving models at scale" },
      { title: "Feature Stores", description: "Managing ML features" },
      { title: "Model Monitoring", description: "Drift detection and alerts" },
      { title: "A/B Testing", description: "Experiment tracking and analysis" },
      { title: "CI/CD for ML", description: "Automated training pipelines" },
    ],
    roadmap: {
      difficulty: "advanced",
      estimatedHours: 35,
      prerequisites: ["ML Basics", "DevOps"],
      roadmapUrl: "https://roadmap.sh/mlops"
    }
  },
  { 
    symbol: "Ddd", 
    name: "DDD", 
    number: 59, 
    category: "architecture", 
    description: "Domain Driven Design",
    subTopics: [
      { title: "Bounded Contexts", description: "Defining domain boundaries" },
      { title: "Aggregates", description: "Consistency boundaries and roots" },
      { title: "Value Objects", description: "Immutable domain concepts" },
      { title: "Domain Events", description: "Communicating changes" },
      { title: "Ubiquitous Language", description: "Shared vocabulary with domain experts" },
    ],
    roadmap: {
      difficulty: "advanced",
      estimatedHours: 30,
      prerequisites: ["OOP", "Software Architecture"],
      roadmapUrl: "https://roadmap.sh/software-architect"
    }
  },
  { 
    symbol: "Tst", 
    name: "Testing", 
    number: 60, 
    category: "devops", 
    description: "Software testing strategies",
    subTopics: [
      { title: "Unit Testing", description: "Testing individual components" },
      { title: "Integration Testing", description: "Testing component interactions" },
      { title: "E2E Testing", description: "End-to-end user flow testing" },
      { title: "TDD", description: "Test-driven development workflow" },
      { title: "Mocking", description: "Isolating dependencies in tests" },
    ],
    roadmap: {
      difficulty: "intermediate",
      estimatedHours: 30,
      prerequisites: ["Basic Programming"],
      roadmapUrl: "https://roadmap.sh/qa"
    }
  },
]

// Heatmap storage key
const HEATMAP_STORAGE_KEY = "periodic-table-heatmap"

interface HeatmapEntry {
  visits: number
  lastVisited: string
  actions: number
}

interface HeatmapData {
  [elementNumber: number]: HeatmapEntry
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
      const existing = prev[elementNumber] || { visits: 0, actions: 0 }
      const updated = {
        ...prev,
        [elementNumber]: {
          visits: existing.visits + 1,
          actions: existing.actions,
          lastVisited: new Date().toISOString(),
        },
      }
      localStorage.setItem(HEATMAP_STORAGE_KEY, JSON.stringify(updated))
      return updated
    })
  }, [])

  const recordAction = useCallback((elementNumber: number) => {
    setHeatmapData((prev) => {
      const existing = prev[elementNumber] || { visits: 0, actions: 0, lastVisited: new Date().toISOString() }
      const updated = {
        ...prev,
        [elementNumber]: {
          ...existing,
          actions: existing.actions + 1,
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

  const getRecencyLevel = useCallback((elementNumber: number): number => {
    const lastVisited = heatmapData[elementNumber]?.lastVisited
    if (!lastVisited) return 0
    
    const daysSince = Math.floor((Date.now() - new Date(lastVisited).getTime()) / (1000 * 60 * 60 * 24))
    if (daysSince === 0) return 4 // Today
    if (daysSince <= 3) return 3 // This week
    if (daysSince <= 7) return 2 // Last week
    if (daysSince <= 30) return 1 // This month
    return 0 // Older
  }, [heatmapData])

  const getElementData = useCallback((elementNumber: number): HeatmapEntry | null => {
    return heatmapData[elementNumber] || null
  }, [heatmapData])

  return { heatmapData, recordVisit, recordAction, getHeatLevel, getRecencyLevel, getElementData }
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
    icon: <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4" />,
    color: "bg-orange-500/20 border-orange-500/50 text-orange-400 hover:bg-orange-500/30",
    getUrl: (prompt: string) => `https://claude.ai/new?q=${encodeURIComponent(prompt)}`
  },
  {
    name: "ChatGPT",
    icon: <MessageSquare className="w-3.5 h-3.5 sm:w-4 sm:h-4" />,
    color: "bg-emerald-500/20 border-emerald-500/50 text-emerald-400 hover:bg-emerald-500/30",
    getUrl: (prompt: string) => `https://chat.openai.com/?q=${encodeURIComponent(prompt)}`
  },
  {
    name: "Grok",
    icon: <Zap className="w-3.5 h-3.5 sm:w-4 sm:h-4" />,
    color: "bg-blue-500/20 border-blue-500/50 text-blue-400 hover:bg-blue-500/30",
    getUrl: (prompt: string) => `https://grok.x.ai/?q=${encodeURIComponent(prompt)}`
  },
  {
    name: "Gemini",
    icon: <Brain className="w-3.5 h-3.5 sm:w-4 sm:h-4" />,
    color: "bg-violet-500/20 border-violet-500/50 text-violet-400 hover:bg-violet-500/30",
    getUrl: (prompt: string) => `https://gemini.google.com/app?q=${encodeURIComponent(prompt)}`
  },
]

function formatTimeAgo(dateStr: string): string {
  const date = new Date(dateStr)
  const now = new Date()
  const diffMs = now.getTime() - date.getTime()
  const diffMins = Math.floor(diffMs / 60000)
  const diffHours = Math.floor(diffMs / 3600000)
  const diffDays = Math.floor(diffMs / 86400000)
  
  if (diffMins < 1) return "Just now"
  if (diffMins < 60) return `${diffMins}m ago`
  if (diffHours < 24) return `${diffHours}h ago`
  if (diffDays === 1) return "Yesterday"
  if (diffDays < 7) return `${diffDays}d ago`
  if (diffDays < 30) return `${Math.floor(diffDays / 7)}w ago`
  return `${Math.floor(diffDays / 30)}mo ago`
}

function HeatmapIndicator({ level, recency }: { level: number; recency: number }) {
  if (level === 0) return null
  
  return (
    <div className="absolute -top-0.5 -right-0.5 sm:-top-1 sm:-right-1 flex items-center gap-px z-10">
      <div className={cn(
        "w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full flex items-center justify-center",
        level === 1 && "bg-amber-400/40",
        level === 2 && "bg-orange-400/50",
        level === 3 && "bg-orange-500/60",
        level >= 4 && "bg-rose-500/70",
      )}>
        <Flame 
          className={cn(
            "w-1.5 h-1.5 sm:w-2 sm:h-2",
            level === 1 && "text-amber-300",
            level === 2 && "text-orange-300",
            level === 3 && "text-orange-400",
            level >= 4 && "text-rose-400",
          )}
          fill="currentColor"
        />
      </div>
      {recency >= 3 && (
        <div className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-emerald-400 animate-pulse" />
      )}
    </div>
  )
}

function ElementDialog({ 
  element, 
  open, 
  onOpenChange,
  onVisit,
  onAction,
  elementData
}: { 
  element: Element | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onVisit: (elementNumber: number) => void
  onAction: (elementNumber: number) => void
  elementData: HeatmapEntry | null
}) {
  const [copied, setCopied] = useState(false)
  const [selectedSubTopic, setSelectedSubTopic] = useState<number | null>(null)
  
  useEffect(() => {
    if (open && element) {
      onVisit(element.number)
    }
    // Reset selection when dialog opens/closes
    setSelectedSubTopic(null)
  }, [open, element, onVisit])
  
  if (!element) return null
  
  const colors = categoryColors[element.category]
  const difficulty = difficultyConfig[element.roadmap.difficulty]
  const selectedSub = selectedSubTopic !== null ? element.subTopics[selectedSubTopic] : undefined
  const prompt = generatePrompt(element, selectedSub)
  
  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(prompt)
    setCopied(true)
    onAction(element.number)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleLLMClick = () => {
    onAction(element.number)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className={cn(
        "w-[95vw] max-w-3xl max-h-[85vh] overflow-y-auto p-3 sm:p-4 md:p-6 scrollbar-thin",
        "bg-card/95 backdrop-blur-xl border-2",
        colors.border
      )}>
        <DialogHeader>
          <div className="flex items-start gap-2 sm:gap-3 md:gap-4">
            <div className={cn(
              "w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-lg sm:rounded-xl flex items-center justify-center border-2 text-lg sm:text-xl md:text-2xl font-bold font-mono shrink-0",
              colors.bg,
              colors.border,
              colors.text
            )}>
              {element.symbol}
            </div>
            <div className="flex-1 min-w-0">
              <DialogTitle className="text-lg sm:text-xl md:text-2xl font-bold text-foreground leading-tight">
                {element.name}
              </DialogTitle>
              <DialogDescription className={cn("text-xs sm:text-sm font-medium mt-0.5 sm:mt-1", colors.text)}>
                {categoryLabels[element.category]}
              </DialogDescription>
              <p className="text-xs sm:text-sm text-muted-foreground mt-1 sm:mt-2 line-clamp-2">
                {element.description}
              </p>
            </div>
          </div>
        </DialogHeader>

        {/* Learning Activity Stats */}
        {elementData && (
          <div className="mt-3 sm:mt-4 p-2 sm:p-3 rounded-lg bg-secondary/50 border border-border">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary" />
              <span className="text-xs sm:text-sm font-medium text-foreground">Your Learning Activity</span>
            </div>
            <div className="grid grid-cols-3 gap-2 sm:gap-3">
              <div className="text-center">
                <div className="text-base sm:text-lg md:text-xl font-bold text-foreground">{elementData.visits}</div>
                <div className="text-[10px] sm:text-xs text-muted-foreground">Visits</div>
              </div>
              <div className="text-center">
                <div className="text-base sm:text-lg md:text-xl font-bold text-foreground">{elementData.actions}</div>
                <div className="text-[10px] sm:text-xs text-muted-foreground">Actions</div>
              </div>
              <div className="text-center">
                <div className="text-xs sm:text-sm font-medium text-primary">{formatTimeAgo(elementData.lastVisited)}</div>
                <div className="text-[10px] sm:text-xs text-muted-foreground">Last Visit</div>
              </div>
            </div>
          </div>
        )}

        {/* Roadmap.sh Data */}
        <div className="mt-3 sm:mt-4 md:mt-6 grid grid-cols-3 gap-1.5 sm:gap-2 md:gap-3">
          <div className={cn("p-1.5 sm:p-2 md:p-3 rounded-lg border", difficulty.color, "border-current/30")}>
            <div className="flex items-center gap-1 sm:gap-1.5 mb-0.5 sm:mb-1">
              <Target className="w-3 h-3 sm:w-3.5 sm:h-3.5 md:w-4 md:h-4" />
              <span className="text-[9px] sm:text-[10px] md:text-xs font-medium">Difficulty</span>
            </div>
            <span className="text-[10px] sm:text-xs md:text-sm font-bold">{difficulty.label}</span>
          </div>
          <div className="p-1.5 sm:p-2 md:p-3 rounded-lg border bg-blue-500/20 border-blue-500/30 text-blue-400">
            <div className="flex items-center gap-1 sm:gap-1.5 mb-0.5 sm:mb-1">
              <Clock className="w-3 h-3 sm:w-3.5 sm:h-3.5 md:w-4 md:h-4" />
              <span className="text-[9px] sm:text-[10px] md:text-xs font-medium">Time</span>
            </div>
            <span className="text-[10px] sm:text-xs md:text-sm font-bold">{element.roadmap.estimatedHours}h</span>
          </div>
          <div className="p-1.5 sm:p-2 md:p-3 rounded-lg border bg-violet-500/20 border-violet-500/30 text-violet-400">
            <div className="flex items-center gap-1 sm:gap-1.5 mb-0.5 sm:mb-1">
              <BookOpen className="w-3 h-3 sm:w-3.5 sm:h-3.5 md:w-4 md:h-4" />
              <span className="text-[9px] sm:text-[10px] md:text-xs font-medium">Prerequisites</span>
            </div>
            <span className="text-[10px] sm:text-xs md:text-sm font-medium line-clamp-1">
              {element.roadmap.prerequisites.length > 0 
                ? element.roadmap.prerequisites[0]
                : 'None'}
            </span>
          </div>
        </div>

        {/* Sub-topics Grid */}
        <div className="mt-3 sm:mt-4 md:mt-6">
          <h3 className="text-xs sm:text-sm font-semibold text-foreground mb-2 sm:mb-3 flex items-center gap-2">
            <span className={cn("w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full", colors.bg, colors.border, "border")} />
            Explore Sub-topics
          </h3>
          <div className="grid grid-cols-1 gap-1.5 sm:gap-2">
            {element.subTopics.map((subTopic, index) => (
              <button
                key={index}
                onClick={() => setSelectedSubTopic(selectedSubTopic === index ? null : index)}
                className={cn(
                  "p-2 sm:p-2.5 md:p-3 rounded-lg border text-left transition-all",
                  selectedSubTopic === index
                    ? cn(colors.bg, colors.border, "shadow-lg", colors.glow)
                    : "bg-secondary/50 border-border hover:border-foreground/30"
                )}
              >
                <div className="flex items-start gap-1.5 sm:gap-2">
                  <span className={cn(
                    "text-[9px] sm:text-[10px] md:text-xs font-mono px-1 sm:px-1.5 py-0.5 rounded shrink-0",
                    colors.bg, colors.text
                  )}>
                    {(index + 1).toString().padStart(2, '0')}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h4 className="text-[11px] sm:text-xs md:text-sm font-medium text-foreground line-clamp-1">
                      {subTopic.title}
                    </h4>
                    <p className="text-[9px] sm:text-[10px] md:text-xs text-muted-foreground mt-0.5 line-clamp-1 sm:line-clamp-2">
                      {subTopic.description}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* LLM Prompt Section */}
        <div className="mt-3 sm:mt-4 md:mt-6 pt-3 sm:pt-4 md:pt-6 border-t border-border">
          <h3 className="text-xs sm:text-sm font-semibold text-foreground mb-2 sm:mb-3 flex flex-wrap items-center gap-1.5 sm:gap-2">
            <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary" />
            <span>Deep Dive with AI</span>
            {selectedSubTopic !== null && (
              <span className={cn("text-[10px] sm:text-xs px-1.5 sm:px-2 py-0.5 rounded", colors.bg, colors.text)}>
                {element.subTopics[selectedSubTopic].title}
              </span>
            )}
          </h3>

          {/* Prompt Preview */}
          <div className="relative group">
            <div className="bg-secondary/50 rounded-lg p-2 sm:p-3 md:p-4 border border-border max-h-24 sm:max-h-32 md:max-h-40 overflow-y-auto scrollbar-thin">
              <pre className="text-[9px] sm:text-[10px] md:text-xs text-muted-foreground whitespace-pre-wrap font-mono">
                {prompt.slice(0, 300)}...
              </pre>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={copyToClipboard}
              className="absolute top-1.5 right-1.5 sm:top-2 sm:right-2 h-6 sm:h-7 md:h-8 gap-1 sm:gap-1.5 md:gap-2 text-[10px] sm:text-xs px-2 sm:px-3"
            >
              {copied ? (
                <>
                  <Check className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                  <span className="hidden sm:inline">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                  <span className="hidden sm:inline">Copy</span>
                </>
              )}
            </Button>
          </div>

          {/* LLM Provider Buttons */}
          <div className="mt-2 sm:mt-3 md:mt-4 grid grid-cols-2 gap-1.5 sm:gap-2">
            {llmProviders.map((provider) => (
              <a
                key={provider.name}
                href={provider.getUrl(prompt)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleLLMClick}
                className={cn(
                  "inline-flex items-center justify-center gap-1 sm:gap-1.5 md:gap-2 px-2 sm:px-3 md:px-4 py-1.5 sm:py-2 rounded-lg border text-[10px] sm:text-xs md:text-sm font-medium transition-all",
                  provider.color
                )}
              >
                {provider.icon}
                {provider.name}
              </a>
            ))}
          </div>
        </div>

        {/* External Links */}
        <div className="mt-3 sm:mt-4 md:mt-6 pt-3 sm:pt-4 md:pt-6 border-t border-border grid grid-cols-2 gap-1.5 sm:gap-2">
          <a
            href={`https://bytebytego.com/guides/`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleLLMClick}
            className={cn(
              "flex items-center justify-center gap-1.5 sm:gap-2 w-full py-2 sm:py-2.5 md:py-3 rounded-lg border-2 transition-all text-[10px] sm:text-xs md:text-sm",
              colors.bg, colors.border, colors.text,
              "hover:scale-[1.02]"
            )}
          >
            <span className="font-mono font-bold">Bb</span>
            <span className="hidden xs:inline">ByteByteGo</span>
            <ExternalLink className="w-3 h-3 sm:w-3.5 sm:h-3.5 md:w-4 md:h-4" />
          </a>
          {element.roadmap.roadmapUrl && (
            <a
              href={element.roadmap.roadmapUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleLLMClick}
              className="flex items-center justify-center gap-1.5 sm:gap-2 w-full py-2 sm:py-2.5 md:py-3 rounded-lg border-2 transition-all text-[10px] sm:text-xs md:text-sm bg-emerald-500/20 border-emerald-500/50 text-emerald-400 hover:scale-[1.02]"
            >
              <BookOpen className="w-3 h-3 sm:w-3.5 sm:h-3.5 md:w-4 md:h-4" />
              <span className="hidden xs:inline">roadmap.sh</span>
              <ExternalLink className="w-3 h-3 sm:w-3.5 sm:h-3.5 md:w-4 md:h-4" />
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
  recencyLevel,
  elementData,
  onHover,
  onLeave,
  onClick
}: { 
  element: Element
  isSelected: boolean
  heatLevel: number
  recencyLevel: number
  elementData: HeatmapEntry | null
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
        "group relative w-full aspect-square flex flex-col items-center justify-center p-0.5 xs:p-1 sm:p-1.5 md:p-2 rounded sm:rounded-md md:rounded-lg border transition-all duration-300 cursor-pointer overflow-hidden",
        colors.bg,
        colors.border,
        isSelected 
          ? cn("scale-105 sm:scale-110 z-10 shadow-lg border-2", colors.glow) 
          : "hover:scale-105 hover:z-10 hover:border-2"
      )}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
    >
      {/* Heatmap indicator */}
      <HeatmapIndicator level={heatLevel} recency={recencyLevel} />
      
      {/* Element number */}
      <span className="absolute top-px left-px xs:top-0.5 xs:left-0.5 sm:top-1 sm:left-1 text-[5px] xs:text-[6px] sm:text-[8px] md:text-[10px] text-muted-foreground font-mono">
        {element.number}
      </span>
      
      {/* Difficulty indicator */}
      <span className={cn(
        "absolute bottom-px left-px xs:bottom-0.5 xs:left-0.5 sm:bottom-1 sm:left-1 w-0.5 h-0.5 xs:w-1 xs:h-1 sm:w-1.5 sm:h-1.5 rounded-full",
        element.roadmap.difficulty === "beginner" && "bg-emerald-400",
        element.roadmap.difficulty === "intermediate" && "bg-amber-400",
        element.roadmap.difficulty === "advanced" && "bg-rose-400",
      )} title={difficulty.label} />
      
      {/* Visit count indicator */}
      {elementData && elementData.visits > 0 && (
        <span className="absolute bottom-px right-px xs:bottom-0.5 xs:right-0.5 sm:bottom-1 sm:right-1 text-[5px] xs:text-[6px] sm:text-[7px] md:text-[8px] text-muted-foreground font-mono">
          {elementData.visits}x
        </span>
      )}
      
      {/* Symbol */}
      <span className={cn(
        "text-[10px] xs:text-xs sm:text-base md:text-lg lg:text-2xl font-bold font-mono transition-all leading-none",
        colors.text,
        "group-hover:scale-110"
      )}>
        {element.symbol}
      </span>
      
      {/* Name */}
      <span className="text-[4px] xs:text-[5px] sm:text-[7px] md:text-[8px] lg:text-[10px] text-foreground/80 text-center leading-tight mt-0.5 line-clamp-1 px-0.5 max-w-full">
        {element.name}
      </span>
    </button>
  )
}

function Legend() {
  return (
    <div className="flex flex-wrap justify-center gap-x-2 gap-y-1.5 sm:gap-x-3 sm:gap-y-2 md:gap-x-4 md:gap-y-3 mt-4 sm:mt-6 md:mt-8">
      {(Object.keys(categoryColors) as Category[]).map((category) => {
        const colors = categoryColors[category]
        return (
          <div key={category} className="flex items-center gap-1 sm:gap-1.5">
            <div className={cn(
              "w-2 h-2 sm:w-2.5 sm:h-2.5 md:w-3 md:h-3 lg:w-4 lg:h-4 rounded-sm border",
              colors.bg,
              colors.border
            )} />
            <span className="text-[8px] sm:text-[10px] md:text-xs lg:text-sm text-muted-foreground">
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
    <div className="flex flex-wrap justify-center gap-x-2 gap-y-1.5 sm:gap-x-3 sm:gap-y-2 md:gap-x-4 mt-2 sm:mt-3 md:mt-4">
      {(Object.keys(difficultyConfig) as Difficulty[]).map((diff) => {
        const config = difficultyConfig[diff]
        return (
          <div key={diff} className="flex items-center gap-1 sm:gap-1.5">
            <div className={cn(
              "w-1 h-1 sm:w-1.5 sm:h-1.5 md:w-2 md:h-2 rounded-full",
              diff === "beginner" && "bg-emerald-400",
              diff === "intermediate" && "bg-amber-400",
              diff === "advanced" && "bg-rose-400",
            )} />
            <span className="text-[8px] sm:text-[10px] md:text-xs text-muted-foreground">
              {config.label}
            </span>
          </div>
        )
      })}
      <div className="flex items-center gap-1 sm:gap-1.5">
        <Flame className="w-2 h-2 sm:w-2.5 sm:h-2.5 md:w-3 md:h-3 text-orange-400" fill="currentColor" />
        <span className="text-[8px] sm:text-[10px] md:text-xs text-muted-foreground">
          Visits
        </span>
      </div>
      <div className="flex items-center gap-1 sm:gap-1.5">
        <div className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-emerald-400 animate-pulse" />
        <span className="text-[8px] sm:text-[10px] md:text-xs text-muted-foreground">
          Recent
        </span>
      </div>
    </div>
  )
}

const sortModeLabels: Record<SortMode, string> = {
  "default": "Default",
  "most-visited": "Most Visited",
  "recently-visited": "Recent",
  "least-visited": "Least Visited",
  "difficulty": "Difficulty"
}

export function PeriodicTable() {
  const [hoveredElement, setHoveredElement] = useState<Element | null>(null)
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null)
  const [sortMode, setSortMode] = useState<SortMode>("default")
  const [dialogElement, setDialogElement] = useState<Element | null>(null)
  const [dialogOpen, setDialogOpen] = useState(false)
  const { heatmapData, recordVisit, recordAction, getHeatLevel, getRecencyLevel, getElementData } = useHeatmap()

  // Sort elements based on mode
  const sortedElements = useMemo(() => {
    const filtered = selectedCategory 
      ? elements.filter(e => e.category === selectedCategory)
      : [...elements]
    
    switch (sortMode) {
      case "most-visited":
        return filtered.sort((a, b) => {
          const aVisits = heatmapData[a.number]?.visits || 0
          const bVisits = heatmapData[b.number]?.visits || 0
          return bVisits - aVisits
        })
      case "least-visited":
        return filtered.sort((a, b) => {
          const aVisits = heatmapData[a.number]?.visits || 0
          const bVisits = heatmapData[b.number]?.visits || 0
          return aVisits - bVisits
        })
      case "recently-visited":
        return filtered.sort((a, b) => {
          const aDate = heatmapData[a.number]?.lastVisited || "1970-01-01"
          const bDate = heatmapData[b.number]?.lastVisited || "1970-01-01"
          return new Date(bDate).getTime() - new Date(aDate).getTime()
        })
      case "difficulty":
        return filtered.sort((a, b) => {
          return difficultyConfig[a.roadmap.difficulty].order - difficultyConfig[b.roadmap.difficulty].order
        })
      default:
        return filtered
    }
  }, [selectedCategory, sortMode, heatmapData])

  // Organize elements into rows for grid display
  const getGridRows = () => {
    if (sortMode !== "default" || selectedCategory) {
      // When sorted or filtered, use a simple grid
      return [sortedElements]
    }
    // Default periodic table layout
    return [
      elements.slice(0, 6),   // Row 1: 6 elements
      elements.slice(6, 12),  // Row 2: 6 elements
      elements.slice(12, 18), // Row 3: 6 elements
      elements.slice(18, 24), // Row 4: 6 elements
      elements.slice(24, 29), // Row 5: 5 elements
      elements.slice(29, 35), // Row 6: 6 elements
      elements.slice(35, 42), // Row 7: 7 elements
      elements.slice(42, 48), // Row 8: 6 elements
      elements.slice(48, 54), // Row 9: 6 elements
      elements.slice(54, 60), // Row 10: 6 elements
    ]
  }

  const handleElementClick = (element: Element) => {
    setDialogElement(element)
    setDialogOpen(true)
  }

  const isUsingGrid = sortMode !== "default" || selectedCategory !== null

  return (
    <div className="w-full max-w-7xl mx-auto px-2 sm:px-4">
      {/* Header */}
      <div className="text-center mb-4 sm:mb-6 md:mb-8 lg:mb-12">
        <div className="inline-flex items-center gap-1.5 sm:gap-2 mb-2 sm:mb-3 md:mb-4 px-2 sm:px-3 md:px-4 py-1 sm:py-1.5 md:py-2 rounded-full bg-primary/10 border border-primary/30">
          <span className="text-[10px] sm:text-xs md:text-sm lg:text-base font-mono text-primary">Bb</span>
          <span className="text-[8px] sm:text-[10px] md:text-xs lg:text-sm text-muted-foreground">ByteByteGo + roadmap.sh</span>
        </div>
        <h1 className="text-xl sm:text-2xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-foreground mb-1 sm:mb-2 md:mb-3 text-balance leading-tight">
          Periodic Table of
          <span className="block text-primary">Byte-Sized Learning</span>
        </h1>
        <p className="text-[10px] sm:text-xs md:text-sm lg:text-base text-muted-foreground max-w-2xl mx-auto text-pretty px-2 sm:px-4">
          {elements.length} engineering topics. Click any element to explore in depth with AI.
        </p>
      </div>

      {/* Controls */}
      <div className="flex flex-col gap-2 sm:gap-3 mb-3 sm:mb-4 md:mb-6 lg:mb-8">
        {/* Sort Mode */}
        <div className="flex flex-wrap justify-center gap-1 sm:gap-1.5 md:gap-2">
          <div className="flex items-center gap-1 sm:gap-1.5 mr-1 sm:mr-2">
            <ArrowUpDown className="w-3 h-3 sm:w-3.5 sm:h-3.5 md:w-4 md:h-4 text-muted-foreground" />
            <span className="text-[9px] sm:text-[10px] md:text-xs text-muted-foreground">Sort:</span>
          </div>
          {(Object.keys(sortModeLabels) as SortMode[]).map((mode) => (
            <button
              key={mode}
              onClick={() => setSortMode(mode)}
              className={cn(
                "px-1.5 sm:px-2 md:px-3 py-0.5 sm:py-1 md:py-1.5 rounded-full text-[8px] sm:text-[10px] md:text-xs font-medium transition-all border",
                sortMode === mode
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-transparent text-foreground/70 border-border hover:border-foreground/50"
              )}
            >
              {sortModeLabels[mode]}
            </button>
          ))}
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-1 sm:gap-1.5 md:gap-2 px-1 sm:px-2">
          <button
            onClick={() => setSelectedCategory(null)}
            className={cn(
              "px-1.5 sm:px-2 md:px-3 py-0.5 sm:py-1 md:py-1.5 rounded-full text-[8px] sm:text-[10px] md:text-xs font-medium transition-all border",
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
                  "px-1.5 sm:px-2 md:px-3 py-0.5 sm:py-1 md:py-1.5 rounded-full text-[8px] sm:text-[10px] md:text-xs font-medium transition-all border",
                  selectedCategory === category
                    ? cn(colors.bg, colors.border, colors.text)
                    : "bg-transparent text-foreground/70 border-border hover:border-foreground/50"
                )}
              >
                <span className="hidden md:inline">{categoryLabels[category]}</span>
                <span className="md:hidden">{categoryLabels[category].split(' ')[0].slice(0, 6)}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Periodic Table Grid */}
      <div className="relative">
        {isUsingGrid ? (
          // Flexible grid for sorted/filtered view
          <div className="grid grid-cols-5 xs:grid-cols-6 sm:grid-cols-8 md:grid-cols-10 lg:grid-cols-12 gap-0.5 xs:gap-1 sm:gap-1.5 md:gap-2">
            {sortedElements.map((element) => (
              <ElementCard 
                key={element.number}
                element={element}
                isSelected={hoveredElement?.number === element.number}
                heatLevel={getHeatLevel(element.number)}
                recencyLevel={getRecencyLevel(element.number)}
                elementData={getElementData(element.number)}
                onHover={() => setHoveredElement(element)}
                onLeave={() => setHoveredElement(null)}
                onClick={() => handleElementClick(element)}
              />
            ))}
          </div>
        ) : (
          // Periodic table layout
          <div className="flex flex-col gap-0.5 xs:gap-1 sm:gap-1.5 md:gap-2">
            {getGridRows().map((row, rowIndex) => (
              <div 
                key={rowIndex} 
                className="grid justify-center gap-0.5 xs:gap-1 sm:gap-1.5 md:gap-2"
                style={{
                  gridTemplateColumns: `repeat(${Math.min(row.length, 10)}, minmax(0, 1fr))`,
                  maxWidth: `${Math.min(row.length, 10) * 70 + (Math.min(row.length, 10) - 1) * 8}px`,
                  margin: '0 auto'
                }}
              >
                {row.map((element) => (
                  <ElementCard 
                    key={element.number}
                    element={element}
                    isSelected={hoveredElement?.number === element.number}
                    heatLevel={getHeatLevel(element.number)}
                    recencyLevel={getRecencyLevel(element.number)}
                    elementData={getElementData(element.number)}
                    onHover={() => setHoveredElement(element)}
                    onLeave={() => setHoveredElement(null)}
                    onClick={() => handleElementClick(element)}
                  />
                ))}
              </div>
            ))}
          </div>
        )}

        {/* Hover Info Panel - Hidden on mobile, shown on lg+ */}
        <div 
          className={cn(
            "hidden lg:block fixed top-1/2 right-4 -translate-y-1/2",
            "w-52 xl:w-60 p-3 xl:p-4 rounded-xl",
            "bg-card/95 backdrop-blur-sm border-2 border-border shadow-xl",
            "transition-all duration-300 z-50",
            hoveredElement ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4 pointer-events-none"
          )}
        >
          {hoveredElement && (
            <>
              <div className="flex items-start gap-2 xl:gap-3 mb-2 xl:mb-3">
                <div className={cn(
                  "w-10 h-10 xl:w-12 xl:h-12 rounded-lg flex items-center justify-center border-2 text-base xl:text-xl font-bold font-mono",
                  categoryColors[hoveredElement.category].bg,
                  categoryColors[hoveredElement.category].border,
                  categoryColors[hoveredElement.category].text
                )}>
                  {hoveredElement.symbol}
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm xl:text-base font-semibold text-foreground truncate">
                    {hoveredElement.name}
                  </h3>
                  <span className={cn(
                    "text-[10px] xl:text-xs font-medium",
                    categoryColors[hoveredElement.category].text
                  )}>
                    {categoryLabels[hoveredElement.category]}
                  </span>
                </div>
              </div>
              <p className="text-xs xl:text-sm text-muted-foreground leading-relaxed line-clamp-2">
                {hoveredElement.description}
              </p>
              <div className="mt-2 xl:mt-3 pt-2 xl:pt-3 border-t border-border">
                <div className="flex items-center justify-between text-[10px] xl:text-xs">
                  <span className={cn(
                    "px-1.5 py-0.5 rounded",
                    difficultyConfig[hoveredElement.roadmap.difficulty].color
                  )}>
                    {difficultyConfig[hoveredElement.roadmap.difficulty].label}
                  </span>
                  <span className="text-muted-foreground">
                    {hoveredElement.roadmap.estimatedHours}h
                  </span>
                </div>
              </div>
              {getElementData(hoveredElement.number) && (
                <div className="mt-2 pt-2 border-t border-border flex items-center justify-between text-[10px] xl:text-xs">
                  <span className="text-muted-foreground">
                    {getElementData(hoveredElement.number)?.visits || 0} visits
                  </span>
                  <span className="text-primary">
                    {formatTimeAgo(getElementData(hoveredElement.number)?.lastVisited || "")}
                  </span>
                </div>
              )}
              <div className="mt-2 flex items-center gap-1.5">
                <span className="text-[10px] xl:text-xs text-primary font-medium">
                  Click to explore
                </span>
                <Sparkles className="w-2.5 h-2.5 xl:w-3 xl:h-3 text-primary" />
              </div>
            </>
          )}
        </div>
      </div>

      {/* Legend */}
      <Legend />
      <DifficultyLegend />

      {/* Footer Stats */}
      <div className="flex flex-wrap justify-center gap-3 sm:gap-4 md:gap-6 lg:gap-12 mt-4 sm:mt-6 md:mt-8 lg:mt-12 pt-4 sm:pt-6 md:pt-8 border-t border-border">
        <div className="text-center">
          <div className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-foreground">{elements.length}</div>
          <div className="text-[8px] sm:text-[10px] md:text-xs lg:text-sm text-muted-foreground">Elements</div>
        </div>
        <div className="text-center">
          <div className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-foreground">{Object.keys(categoryColors).length}</div>
          <div className="text-[8px] sm:text-[10px] md:text-xs lg:text-sm text-muted-foreground">Categories</div>
        </div>
        <div className="text-center">
          <div className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-primary">1M+</div>
          <div className="text-[8px] sm:text-[10px] md:text-xs lg:text-sm text-muted-foreground">Developers</div>
        </div>
        <div className="text-center">
          <div className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-foreground">
            {Object.values(heatmapData).reduce((sum, d) => sum + d.visits, 0)}
          </div>
          <div className="text-[8px] sm:text-[10px] md:text-xs lg:text-sm text-muted-foreground">Your Visits</div>
        </div>
      </div>

      {/* Element Dialog */}
      <ElementDialog 
        element={dialogElement} 
        open={dialogOpen} 
        onOpenChange={setDialogOpen}
        onVisit={recordVisit}
        onAction={recordAction}
        elementData={dialogElement ? getElementData(dialogElement.number) : null}
      />
    </div>
  )
}
