import { useState } from "react";
import { motion } from "motion/react";
import { TrendingUp, BarChart2, Globe, Search, Layers, ArrowRight, Sparkles, Clock, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button.tsx";
import { Input } from "@/components/ui/input.tsx";
import { Card } from "@/components/ui/card.tsx";
import { Badge } from "@/components/ui/badge.tsx";
import { toast } from "sonner";

const TECH_TRENDS = [
  { name: "React Server Components", trend: "+42%", category: "Frontend", hot: true },
  { name: "Bun.js Runtime", trend: "+38%", category: "Runtime", hot: true },
  { name: "AI-Assisted Coding", trend: "+89%", category: "AI/ML", hot: true },
  { name: "Edge Computing", trend: "+27%", category: "Infrastructure", hot: false },
  { name: "WebAssembly (WASM)", trend: "+31%", category: "Performance", hot: false },
  { name: "Deno Deploy", trend: "+19%", category: "Deployment", hot: false },
];

const ARCHITECTURE_COMPARISONS = [
  { name: "Monolith vs Microservices", pros: ["Simple to start", "Single deployment"], cons: ["Harder to scale", "Tech lock-in"], tag: "Architecture" },
  { name: "REST vs GraphQL", pros: ["Simple, widely supported"], cons: ["Over/under-fetching"], tag: "API Design" },
  { name: "CSR vs SSR vs SSG", pros: ["CSR: rich interactivity"], cons: ["SSR: more complexity"], tag: "Rendering" },
];

export default function ResearchPage() {
  const [query, setQuery] = useState("");
  const [competitorUrl, setCompetitorUrl] = useState("");

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-8">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold">Research Assistant</h1>
        <p className="text-muted-foreground text-sm mt-1">AI-powered research for tech trends, competitor analysis, and architecture decisions.</p>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
        <Card className="p-4 space-y-3">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-primary" />
            <h3 className="font-semibold text-sm">Ask AI Research Assistant</h3>
          </div>
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input className="pl-9" placeholder='e.g. "Compare Next.js vs Remix for a SaaS app"' value={query} onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter" && query.trim()) toast.info(`Researching: "${query}" (connect AI backend)`); }} />
            </div>
            <Button className="cursor-pointer" onClick={() => query.trim() && toast.info(`Researching: "${query}" (connect AI backend)`)}>Research <ArrowRight className="h-4 w-4 ml-1" /></Button>
          </div>
        </Card>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }}>
        <div className="flex items-center gap-2 mb-3">
          <TrendingUp className="h-4 w-4 text-primary" />
          <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Tech Trends</h2>
          <Badge variant="secondary" className="text-[10px] ml-auto cursor-pointer" onClick={() => toast.info("Refresh trends: connect AI backend")}>
            <Clock className="h-3 w-3 mr-1" /> Updated today
          </Badge>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {TECH_TRENDS.map((trend, i) => (
            <motion.div key={trend.name} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 + i * 0.04 }}>
              <Card className="p-4 hover:border-primary/50 transition-colors cursor-pointer group" onClick={() => toast.info(`Deep dive: ${trend.name} (connect AI backend)`)}>
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-medium text-sm group-hover:text-primary transition-colors">{trend.name}</p>
                    <Badge variant="secondary" className="text-[10px] px-1.5 py-0 mt-1.5">{trend.category}</Badge>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-bold text-green-400">{trend.trend}</span>
                    {trend.hot && <p className="text-xs text-orange-400 mt-0.5">🔥 Hot</p>}
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12 }}>
        <div className="flex items-center gap-2 mb-3">
          <Globe className="h-4 w-4 text-primary" />
          <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Competitor Analysis</h2>
        </div>
        <Card className="p-4 space-y-3">
          <p className="text-sm text-muted-foreground">Enter a competitor URL and AI will analyze their product, features, and suggest improvements for your app.</p>
          <div className="flex gap-2">
            <div className="relative flex-1">
              <ExternalLink className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input className="pl-9" placeholder="https://competitor.com" value={competitorUrl} onChange={(e) => setCompetitorUrl(e.target.value)} />
            </div>
            <Button className="cursor-pointer" onClick={() => competitorUrl.trim() && toast.info(`Analyzing: ${competitorUrl} (connect AI backend)`)}>Analyze</Button>
          </div>
        </Card>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.16 }}>
        <div className="flex items-center gap-2 mb-3">
          <Layers className="h-4 w-4 text-primary" />
          <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Architecture Comparisons</h2>
        </div>
        <div className="space-y-3">
          {ARCHITECTURE_COMPARISONS.map((arch, i) => (
            <motion.div key={arch.name} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.16 + i * 0.04 }}>
              <Card className="p-4 hover:border-primary/50 transition-colors cursor-pointer group" onClick={() => toast.info(`Deep dive: ${arch.name} (connect AI backend)`)}>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-sm group-hover:text-primary transition-colors">{arch.name}</span>
                  <Badge variant="secondary" className="text-[10px] px-1.5 py-0">{arch.tag}</Badge>
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
                  <div><span className="text-green-400 font-medium block mb-0.5">✓ Pros</span>{arch.pros.map((p) => <p key={p}>{p}</p>)}</div>
                  <div><span className="text-destructive font-medium block mb-0.5">✗ Cons</span>{arch.cons.map((c) => <p key={c}>{c}</p>)}</div>
                </div>
                <Button variant="ghost" size="sm" className="mt-2 h-7 text-xs cursor-pointer w-full"><BarChart2 className="h-3 w-3 mr-1" /> Full AI Comparison</Button>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
