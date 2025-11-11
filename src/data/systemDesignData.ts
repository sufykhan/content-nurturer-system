export interface SystemDesignProblem {
  id: string;
  title: string;
  description: string;
  difficulty: "Easy" | "Medium" | "Hard";
  category: string;
  estimatedTime: string;
  companies: string[];
  tags: string[];
  requirements: string[];
  constraints: string[];
  components: string[];
  hld?: string; // High-Level Design diagram (Mermaid)
  sequence?: string; // Sequence diagram (Mermaid)
}

export const systemDesignProblems: SystemDesignProblem[] = [
  {
    id: "url-shortener",
    title: "Design a URL Shortener (like bit.ly)",
    description:
      "Design a URL shortening service that converts long URLs into shorter, manageable links. The system should handle billions of URLs and provide fast redirects.",
    difficulty: "Medium",
    category: "Web Services",
    estimatedTime: "45-60 minutes",
    companies: ["Google", "Amazon", "Meta", "Microsoft"],
    tags: ["Hashing", "Caching", "Database", "Scalability"],
    requirements: [
      "Shorten long URLs to shorter aliases",
      "Redirect users from short URL to original URL",
      "Custom short URLs (optional)",
      "Analytics on URL clicks",
      "URL expiration",
      "High availability and low latency",
    ],
    constraints: [
      "100M URLs created per day",
      "Read-heavy system (100:1 read-to-write ratio)",
      "URLs should not be predictable",
      "Service should be highly available",
    ],
    components: [
      "API Gateway",
      "Load Balancer",
      "Application Servers",
      "Database (SQL/NoSQL)",
      "Cache (Redis)",
      "Analytics Service",
    ],
    hld: `graph TB
    subgraph "Client Layer"
        C[Clients/Browsers]
    end

    subgraph "Load Balancing"
        LB[Load Balancer]
    end

    subgraph "Application Layer"
        API1[API Server 1]
        API2[API Server 2]
        API3[API Server 3]
    end

    subgraph "Cache Layer"
        Redis[(Redis Cache)]
    end

    subgraph "Database Layer"
        DB[(PostgreSQL/MySQL)]
        AnalyticsDB[(Analytics DB)]
    end

    subgraph "Services"
        ShortURL[Short URL Generator]
        Analytics[Analytics Service]
    end

    C --> LB
    LB --> API1
    LB --> API2
    LB --> API3

    API1 --> Redis
    API2 --> Redis
    API3 --> Redis

    API1 --> DB
    API2 --> DB
    API3 --> DB

    API1 --> ShortURL
    API2 --> ShortURL
    API3 --> ShortURL

    API1 --> Analytics
    API2 --> Analytics
    API3 --> Analytics

    Analytics --> AnalyticsDB`,
    sequence: `sequenceDiagram
    actor User
    participant LB as Load Balancer
    participant API as API Server
    participant Cache as Redis Cache
    participant DB as Database
    participant Gen as URL Generator

    Note over User,Gen: Create Short URL Flow
    User->>LB: POST /shorten (long_url)
    LB->>API: Forward request
    API->>Gen: Generate short code
    Gen-->>API: Return short code (abc123)
    API->>DB: Store mapping (abc123 -> long_url)
    DB-->>API: Success
    API->>Cache: Cache mapping
    Cache-->>API: Cached
    API-->>User: Return short URL

    Note over User,Gen: Redirect Flow
    User->>LB: GET /abc123
    LB->>API: Forward request
    API->>Cache: Check cache for abc123
    alt Cache Hit
        Cache-->>API: Return long_url
    else Cache Miss
        API->>DB: Query mapping
        DB-->>API: Return long_url
        API->>Cache: Update cache
    end
    API-->>User: 302 Redirect to long_url`,
  },
  {
    id: "twitter-feed",
    title: "Design Twitter News Feed",
    description:
      "Design a news feed system that displays tweets from people a user follows, with real-time updates and infinite scroll.",
    difficulty: "Hard",
    category: "Social Media",
    estimatedTime: "60-90 minutes",
    companies: ["Twitter", "Meta", "LinkedIn", "Instagram"],
    tags: ["Fanout", "Caching", "Real-time", "Scalability"],
    requirements: [
      "User can post tweets",
      "User can follow other users",
      "Display personalized news feed",
      "Real-time feed updates",
      "Handle high read and write traffic",
      "Support for media (images/videos)",
    ],
    constraints: [
      "300M active users",
      "200M tweets per day",
      "Users follow 200 people on average",
      "Feed should load within 200ms",
    ],
    components: [
      "Tweet Service",
      "Timeline Service",
      "Fanout Service",
      "Notification Service",
      "Media Service",
      "Cache Layer",
      "Message Queue",
    ],
  },
  {
    id: "netflix",
    title: "Design Netflix",
    description:
      "Design a video streaming platform that can serve millions of concurrent users with minimal buffering and high quality.",
    difficulty: "Hard",
    category: "Media Streaming",
    estimatedTime: "60-90 minutes",
    companies: ["Netflix", "YouTube", "Amazon Prime", "Disney+"],
    tags: ["CDN", "Video Encoding", "Caching", "Scalability"],
    requirements: [
      "User authentication and profiles",
      "Video catalog and search",
      "Video streaming with adaptive bitrate",
      "Recommendation engine",
      "Watch history and resume playback",
      "Offline downloads",
    ],
    constraints: [
      "200M+ subscribers globally",
      "Millions of concurrent streams",
      "Support multiple devices and resolutions",
      "Minimal buffering and low latency",
      "99.99% availability",
    ],
    components: [
      "Authentication Service",
      "Content Management System",
      "Video Encoding Pipeline",
      "CDN (Content Delivery Network)",
      "Recommendation Engine",
      "Analytics Service",
      "Storage (Object Storage)",
    ],
  },
  {
    id: "uber",
    title: "Design Uber",
    description:
      "Design a ride-sharing platform that matches riders with drivers in real-time and handles millions of rides per day.",
    difficulty: "Hard",
    category: "Location-based Services",
    estimatedTime: "60-90 minutes",
    companies: ["Uber", "Lyft", "Grab", "Ola"],
    tags: ["Geospatial", "Real-time", "Matching", "Scalability"],
    requirements: [
      "User and driver registration",
      "Real-time location tracking",
      "Ride matching algorithm",
      "Fare calculation",
      "Payment processing",
      "Rating and review system",
      "Real-time notifications",
    ],
    constraints: [
      "100M+ active users",
      "1M+ drivers",
      "Millions of rides per day",
      "Sub-second matching time",
      "Handle peak hours",
    ],
    components: [
      "User Service",
      "Driver Service",
      "Location Service (Geospatial DB)",
      "Matching Service",
      "Trip Service",
      "Payment Service",
      "Notification Service",
      "WebSocket Server",
    ],
    hld: `graph TB
    subgraph "Client Applications"
        RiderApp[Rider Mobile App]
        DriverApp[Driver Mobile App]
    end

    subgraph "API Gateway Layer"
        Gateway[API Gateway]
    end

    subgraph "WebSocket Layer"
        WS1[WebSocket Server 1]
        WS2[WebSocket Server 2]
    end

    subgraph "Core Services"
        UserSvc[User Service]
        DriverSvc[Driver Service]
        TripSvc[Trip Service]
        MatchSvc[Matching Service]
    end

    subgraph "Location Services"
        LocationSvc[Location Service]
        GeoSpatial[(GeoSpatial DB<br/>QuadTree/S2)]
    end

    subgraph "Supporting Services"
        PaymentSvc[Payment Service]
        NotifSvc[Notification Service]
        PricingSvc[Pricing Service]
    end

    subgraph "Data Layer"
        UserDB[(User DB)]
        TripDB[(Trip DB)]
        Cache[(Redis Cache)]
    end

    RiderApp --> Gateway
    DriverApp --> Gateway

    Gateway --> WS1
    Gateway --> WS2

    WS1 --> LocationSvc
    WS2 --> LocationSvc

    Gateway --> UserSvc
    Gateway --> DriverSvc
    Gateway --> TripSvc
    Gateway --> MatchSvc

    MatchSvc --> LocationSvc
    LocationSvc --> GeoSpatial

    TripSvc --> PaymentSvc
    TripSvc --> NotifSvc
    TripSvc --> PricingSvc

    UserSvc --> UserDB
    TripSvc --> TripDB
    MatchSvc --> Cache`,
    sequence: `sequenceDiagram
    actor Rider
    actor Driver
    participant Gateway as API Gateway
    participant Match as Matching Service
    participant Loc as Location Service
    participant Trip as Trip Service
    participant Notif as Notification Service
    participant Payment as Payment Service

    Note over Rider,Payment: Ride Request Flow
    Rider->>Gateway: Request ride (pickup location)
    Gateway->>Match: Find available drivers
    Match->>Loc: Query drivers within 5km
    Loc-->>Match: Return nearby drivers (10 drivers)
    Match->>Match: Apply matching algorithm
    Match-->>Gateway: Best driver match
    Gateway->>Notif: Send request to Driver
    Notif->>Driver: Push notification

    Note over Rider,Payment: Driver Accepts
    Driver->>Gateway: Accept ride
    Gateway->>Trip: Create trip record
    Trip-->>Gateway: Trip ID
    Gateway->>Notif: Notify Rider
    Notif->>Rider: Driver on the way

    Note over Rider,Payment: Trip Completion
    Driver->>Gateway: Complete trip
    Gateway->>Trip: Update trip status
    Trip->>Payment: Process payment
    Payment-->>Trip: Payment confirmed
    Trip->>Notif: Send receipt
    Notif->>Rider: Trip completed + Receipt`,
  },
  {
    id: "rate-limiter",
    title: "Design a Rate Limiter",
    description:
      "Design a distributed rate limiting system to prevent abuse and ensure fair API usage across services.",
    difficulty: "Medium",
    category: "Infrastructure",
    estimatedTime: "30-45 minutes",
    companies: ["All Major Tech Companies"],
    tags: ["Rate Limiting", "Redis", "Algorithms", "Distributed Systems"],
    requirements: [
      "Limit requests per user/IP",
      "Support different rate limit rules",
      "Distribute across multiple servers",
      "Low latency overhead",
      "Accurate counting",
      "Provide informative responses when limit is exceeded",
    ],
    constraints: [
      "Handle billions of requests per day",
      "Less than 1ms latency overhead",
      "High availability",
      "Distributed architecture",
    ],
    components: [
      "API Gateway",
      "Rate Limiter Service",
      "Redis (for counters)",
      "Rule Engine",
      "Monitoring Dashboard",
    ],
  },
  {
    id: "messaging-system",
    title: "Design WhatsApp/Messenger",
    description:
      "Design a real-time messaging system supporting text, media, and group chats with end-to-end encryption.",
    difficulty: "Hard",
    category: "Messaging",
    estimatedTime: "60-90 minutes",
    companies: ["WhatsApp", "Meta", "Telegram", "Signal"],
    tags: ["Real-time", "WebSocket", "Encryption", "Scalability"],
    requirements: [
      "One-to-one messaging",
      "Group messaging",
      "Media sharing (images, videos)",
      "Message delivery status",
      "End-to-end encryption",
      "Offline message delivery",
      "Push notifications",
    ],
    constraints: [
      "2B+ users",
      "100B+ messages per day",
      "Real-time delivery (< 100ms)",
      "99.99% uptime",
      "Support for multiple devices",
    ],
    components: [
      "WebSocket Server",
      "Message Service",
      "Media Service",
      "Notification Service",
      "Key Exchange Service",
      "Message Queue",
      "Database (Cassandra/HBase)",
    ],
  },
];

export const systemDesignConcepts = {
  fundamentals: [
    {
      id: "scalability",
      title: "Scalability",
      description: "Vertical vs Horizontal scaling, Load balancing, Sharding",
      icon: "trending-up",
    },
    {
      id: "availability",
      title: "High Availability",
      description: "Redundancy, Failover, Disaster recovery",
      icon: "shield",
    },
    {
      id: "consistency",
      title: "Consistency Models",
      description: "Strong, Eventual, CAP theorem",
      icon: "check-circle",
    },
    {
      id: "caching",
      title: "Caching Strategies",
      description: "Cache-aside, Write-through, Write-behind",
      icon: "zap",
    },
  ],
  components: [
    {
      id: "load-balancer",
      title: "Load Balancers",
      description: "Distribute traffic across servers",
      algorithms: ["Round Robin", "Least Connections", "IP Hash", "Weighted Round Robin"],
    },
    {
      id: "cdn",
      title: "Content Delivery Network",
      description: "Distributed network of servers for content delivery",
      useCases: ["Static content", "Video streaming", "Software distribution"],
    },
    {
      id: "message-queue",
      title: "Message Queues",
      description: "Asynchronous communication between services",
      examples: ["RabbitMQ", "Apache Kafka", "AWS SQS", "Redis Pub/Sub"],
    },
    {
      id: "databases",
      title: "Database Selection",
      description: "SQL vs NoSQL, trade-offs and use cases",
      types: ["Relational (PostgreSQL, MySQL)", "Document (MongoDB)", "Key-Value (Redis)", "Columnar (Cassandra)"],
    },
  ],
};
