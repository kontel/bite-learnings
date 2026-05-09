"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"

type Category = 
  | "system-design"
  | "cloud"
  | "database"
  | "security"
  | "devops"
  | "architecture"
  | "networking"
  | "ai-ml"

interface Element {
  symbol: string
  name: string
  number: number
  category: Category
  description: string
  url?: string
}

const categoryColors: Record<Category, { bg: string; border: string; text: string }> = {
  "system-design": { 
    bg: "bg-cyan-500/20", 
    border: "border-cyan-500/50", 
    text: "text-cyan-400" 
  },
  "cloud": { 
    bg: "bg-emerald-500/20", 
    border: "border-emerald-500/50", 
    text: "text-emerald-400" 
  },
  "database": { 
    bg: "bg-orange-500/20", 
    border: "border-orange-500/50", 
    text: "text-orange-400" 
  },
  "security": { 
    bg: "bg-rose-500/20", 
    border: "border-rose-500/50", 
    text: "text-rose-400" 
  },
  "devops": { 
    bg: "bg-violet-500/20", 
    border: "border-violet-500/50", 
    text: "text-violet-400" 
  },
  "architecture": { 
    bg: "bg-blue-500/20", 
    border: "border-blue-500/50", 
    text: "text-blue-400" 
  },
  "networking": { 
    bg: "bg-amber-500/20", 
    border: "border-amber-500/50", 
    text: "text-amber-400" 
  },
  "ai-ml": { 
    bg: "bg-pink-500/20", 
    border: "border-pink-500/50", 
    text: "text-pink-400" 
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
  { symbol: "API", name: "API Design", number: 1, category: "system-design", description: "RESTful APIs, GraphQL, gRPC design principles" },
  { symbol: "LB", name: "Load Balancer", number: 2, category: "architecture", description: "Distribute traffic across servers" },
  { symbol: "Cd", name: "CDN", number: 3, category: "networking", description: "Content Delivery Networks for fast global access" },
  { symbol: "Dx", name: "Docker", number: 4, category: "devops", description: "Containerization platform for apps" },
  { symbol: "Ci", name: "CI/CD", number: 5, category: "devops", description: "Continuous Integration & Deployment pipelines" },
  { symbol: "Gt", name: "Git", number: 6, category: "devops", description: "Version control and collaboration" },
  
  // Row 2 - Data layer
  { symbol: "Sq", name: "SQL", number: 7, category: "database", description: "Relational database querying" },
  { symbol: "Ns", name: "NoSQL", number: 8, category: "database", description: "Non-relational database patterns" },
  { symbol: "Rd", name: "Redis", number: 9, category: "database", description: "In-memory caching and data store" },
  { symbol: "Sh", name: "Sharding", number: 10, category: "database", description: "Horizontal database partitioning" },
  { symbol: "Rp", name: "Replication", number: 11, category: "database", description: "Data duplication for reliability" },
  { symbol: "Ix", name: "Indexing", number: 12, category: "database", description: "Query optimization techniques" },
  { symbol: "Sc", name: "Scaling DB", number: 13, category: "database", description: "7 strategies to scale databases" },
  
  // Row 3 - Cloud & Infra
  { symbol: "Aw", name: "AWS", number: 14, category: "cloud", description: "Amazon Web Services cheat sheet" },
  { symbol: "K8", name: "Kubernetes", number: 15, category: "cloud", description: "Container orchestration platform" },
  { symbol: "Sv", name: "Serverless", number: 16, category: "cloud", description: "Function-as-a-Service architecture" },
  { symbol: "Mq", name: "Message Queue", number: 17, category: "architecture", description: "Async communication patterns" },
  { symbol: "Ms", name: "Microservices", number: 18, category: "architecture", description: "Distributed service architecture" },
  { symbol: "Mn", name: "Monolith", number: 19, category: "architecture", description: "Single unified application" },
  
  // Row 4 - Security
  { symbol: "Oa", name: "OAuth 2.0", number: 20, category: "security", description: "Authorization framework explained" },
  { symbol: "Jw", name: "JWT", number: 21, category: "security", description: "JSON Web Tokens for auth" },
  { symbol: "Hs", name: "HTTPS", number: 22, category: "security", description: "Secure HTTP communication" },
  { symbol: "Fw", name: "Firewall", number: 23, category: "security", description: "Network security barriers" },
  { symbol: "En", name: "Encryption", number: 24, category: "security", description: "Data protection techniques" },
  
  // Row 5 - Networking
  { symbol: "Dn", name: "DNS", number: 25, category: "networking", description: "Domain Name System resolution" },
  { symbol: "Tc", name: "TCP/IP", number: 26, category: "networking", description: "Network protocol fundamentals" },
  { symbol: "Ws", name: "WebSocket", number: 27, category: "networking", description: "Real-time bidirectional comms" },
  { symbol: "Ht", name: "HTTP", number: 28, category: "networking", description: "Web protocol basics" },
  { symbol: "Np", name: "8 Protocols", number: 29, category: "networking", description: "8 popular network protocols" },
  { symbol: "Se", name: "Search", number: 30, category: "system-design", description: "How search engines work" },
  
  // Row 6 - System Design Patterns
  { symbol: "Cr", name: "Caching", number: 31, category: "system-design", description: "Data caching strategies" },
  { symbol: "Rt", name: "Rate Limit", number: 32, category: "system-design", description: "API throttling techniques" },
  { symbol: "Cb", name: "Circuit Break", number: 33, category: "system-design", description: "Fault tolerance pattern" },
  { symbol: "Sg", name: "Saga Pattern", number: 34, category: "architecture", description: "Distributed transactions" },
  { symbol: "Ev", name: "Event Driven", number: 35, category: "architecture", description: "Event-based architecture" },
  { symbol: "Cq", name: "CQRS", number: 36, category: "architecture", description: "Command Query Separation" },
  
  // Row 7 - AI/ML & Modern
  { symbol: "Gp", name: "ChatGPT", number: 37, category: "ai-ml", description: "How ChatGPT works" },
  { symbol: "Ll", name: "LLMs", number: 38, category: "ai-ml", description: "Large Language Models" },
  { symbol: "Vc", name: "Vector DB", number: 39, category: "ai-ml", description: "Embeddings and similarity" },
  { symbol: "Py", name: "Deploy", number: 40, category: "devops", description: "How companies ship code" },
  { symbol: "Cp", name: "Code Principles", number: 41, category: "system-design", description: "10 coding principles" },
  { symbol: "Sp", name: "System Perf", number: 42, category: "system-design", description: "Performance optimization" },
]

function ElementCard({ 
  element, 
  isSelected,
  onHover,
  onLeave 
}: { 
  element: Element
  isSelected: boolean
  onHover: () => void
  onLeave: () => void
}) {
  const colors = categoryColors[element.category]
  
  return (
    <a
      href={element.url || `https://bytebytego.com/guides/`}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group relative aspect-square flex flex-col items-center justify-center p-1 md:p-2 rounded-lg border-2 transition-all duration-300 cursor-pointer",
        colors.bg,
        colors.border,
        isSelected 
          ? "scale-110 z-10 shadow-lg shadow-current/20" 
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
    </a>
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
          Succinct graphical explanations to engineering topics. Click any element to explore.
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
              <div className="mt-3 pt-3 border-t border-border">
                <span className="text-xs text-primary font-medium">
                  Click to learn more →
                </span>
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
    </div>
  )
}
