import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import {
  Plus,
  GitBranch,
  Upload,
  Clock,
  Folder,
  ArrowRight,
  Star,
  Zap,
  BarChart2,
  GitCommit,
  Sparkles,
  Brain,
  Search,
  ChevronRight,
  Activity,
  TrendingUp,
} from "lucide-react";
import { Button } from "@/components/ui/button.tsx";
import { Card } from "@/components/ui/card.tsx";
import { Badge } from "@/components/ui/badge.tsx";
import { Input } from "@/components/ui/input.tsx";
import { toast } from "sonner";

const MOCK_PROJECTS = [
  { id: "1", name: "E-Commerce Platform", language: "TypeScript", lastEdited: "2 hours ago", starred: true, health: 92 },
  { id: "2", name: "AI Chat Bot", language: "Python", lastEdited: "Yesterday", starred: false, health: 78 },
  { id: "3", name: "Portfolio Website", language: "React", lastEdited: "3 days ago", starred: true, health: 100 },
  { id: "4", name: "REST API Service", language: "Node.js", lastEdited: "1 week ago", starred: false, health: 65 },
];

const LANG_COLORS: Record<string, string> = {
  TypeScript: "bg-blue-500/20 text-blue-400",
  Python: "bg-yellow-500/20 text-yellow-400",
  React: "bg-cyan-500/20 text-cyan-400",
  "Node.js": "bg-green-500/20 text-green-400",
};

const QUICK_ACTIONS = [
  { icon: Plus, label: "New Project", desc: "Start from scratch", href: "/chat" },
  { icon: GitBranch, label: "Clone from GitHub", desc: "Import a repository", href: "/chat" },
  { icon: Upload, label: "Import Files", desc: "Upload your project", href: "/chat" },
];

const MOCK_ACTIVITY = [
  { icon: GitCommit, text: "Committed: feat: add user authentication", time: "5m ago", color: "text-green-400" },
  { icon: Zap, text: "Build succeeded for E-Commerce Platform", time: "23m ago", color: "text-blue-400" },
  { icon: Brain, text: "AI refactored 3 components in Chat Bot", time: "1h ago", color: "text-primary" },
  { icon: Activity, text: "Security scan completed — 0 vulnerabilities", time: "3h ago", color: "text-amber-400" },
  { icon: TrendingUp, text: "Portfolio Website: 100% health score", time: "Yesterday", color: "text-green-400" },
];

const PROACTIVE_ITEMS = [
  { label: "Add TypeScript strict mode", priority: "medium" },
  { label: "REST API missing error handling", priority: "high" },
  { label: "Update 3 outdated dependencies", priority: "low" },
];

const PRIORITY_COLORS: Record<string, string> = {
  high: "text-destructive bg-destructive/10",
  medium: "text-amber-400 bg-amber-400/10",
  low: "text-blue-400 bg-blue-400/10",
};

const MOCK_USER = { name: "Alex" };

export default function DashboardPage() {
  const [projects] = useState(MOCK_PROJECTS);
  const [semanticSearch, setSemanticSearch] = useState("");

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-8">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold">Welcome back, {MOCK_USER.name} 👋</h1>
        <p className="text-muted-foreground text-sm mt-1">What would you like to build today?</p>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.03 }}>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder='Search across all projects by intent, e.g. "where do we handle payments?"'
            className="pl-9 pr-20"
            value={semanticSearch}
            onChange={(e) => setSemanticSearch(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && semanticSearch.trim()) {
                toast.info(`Semantic search: "${semanticSearch}" (connect backend)`);
              }
            }}
          />
          <Badge className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] px-1.5 cursor-pointer" variant="secondary">
            AI Search
          </Badge>
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.04 }}>
        <div className="rounded-xl border border-primary/20 bg-primary/5 p-4">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm font-semibold">AI Proactive Suggestions</span>
          </div>
          <div className="space-y-2">
            {PROACTIVE_ITEMS.map((item, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Badge className={`text-[10px] px-1.5 py-0 capitalize ${PRIORITY_COLORS[item.priority]}`} variant="secondary">{item.priority}</Badge>
                  <span className="text-sm text-muted-foreground">{item.label}</span>
                </div>
                <button className="text-xs text-primary hover:underline cursor-pointer flex-shrink-0" onClick={() => toast.info(`Asking AI: ${item.label} (connect backend)`)}>Fix with AI</button>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
        <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {QUICK_ACTIONS.map((action) => (
            <Link key={action.label} to={action.href}>
              <Card className="p-4 hover:border-primary/50 transition-colors cursor-pointer group flex items-center gap-4">
                <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary/20 transition-colors flex-shrink-0">
                  <action.icon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="font-medium text-sm">{action.label}</div>
                  <div className="text-xs text-muted-foreground">{action.desc}</div>
                </div>
                <ArrowRight className="h-4 w-4 text-muted-foreground ml-auto flex-shrink-0 group-hover:text-primary transition-colors" />
              </Card>
            </Link>
          ))}
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="lg:col-span-2">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Recent Projects</h2>
            <Link to="/projects"><Button variant="ghost" size="sm" className="text-xs cursor-pointer">View all</Button></Link>
          </div>
          <div className="space-y-2">
            {projects.map((proj, i) => (
              <motion.div key={proj.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.04 }}>
                <Link to="/chat">
                  <Card className="p-3 hover:border-primary/50 transition-colors cursor-pointer group flex items-center gap-3">
                    <div className="h-8 w-8 flex items-center justify-center rounded-lg bg-secondary flex-shrink-0">
                      <Folder className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-sm group-hover:text-primary transition-colors truncate">{proj.name}</div>
                      <div className="flex items-center gap-2 mt-0.5">
                        <Badge className={`text-xs px-1.5 py-0 ${LANG_COLORS[proj.language] ?? "bg-secondary text-muted-foreground"}`} variant="secondary">{proj.language}</Badge>
                        <span className="text-xs text-muted-foreground flex items-center gap-0.5"><Clock className="h-3 w-3" /> {proj.lastEdited}</span>
                      </div>
                    </div>
                    <div className="hidden sm:flex items-center gap-1.5 flex-shrink-0">
                      <div className="w-16 h-1.5 rounded-full bg-secondary overflow-hidden">
                        <div className={`h-full rounded-full ${proj.health >= 90 ? "bg-green-400" : proj.health >= 70 ? "bg-amber-400" : "bg-destructive"}`} style={{ width: `${proj.health}%` }} />
                      </div>
                      <span className="text-xs text-muted-foreground tabular-nums">{proj.health}%</span>
                    </div>
                    {proj.starred && <Star className="h-4 w-4 text-yellow-400 fill-yellow-400 flex-shrink-0" />}
                    <ChevronRight className="h-4 w-4 text-muted-foreground flex-shrink-0 group-hover:text-primary transition-colors" />
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
          <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">Activity Feed</h2>
          <Card className="p-4">
            <div className="space-y-4">
              {MOCK_ACTIVITY.map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="h-6 w-6 rounded-full bg-secondary flex items-center justify-center flex-shrink-0 mt-0.5">
                    <item.icon className={`h-3.5 w-3.5 ${item.color}`} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-foreground leading-relaxed">{item.text}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{item.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        <Card className="p-4">
          <div className="flex items-start gap-3">
            <div className="h-9 w-9 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
              <BarChart2 className="h-4 w-4 text-primary" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-sm">AI Project Estimator</h3>
              <p className="text-xs text-muted-foreground mt-0.5 mb-2">Describe a feature and get an AI time and complexity estimate</p>
              <div className="flex gap-2">
                <Input placeholder='e.g. "Add OAuth2 login with Google"' className="text-xs h-8" id="estimate-input" />
                <Button size="sm" className="cursor-pointer h-8 text-xs" onClick={() => {
                  const el = document.getElementById("estimate-input") as HTMLInputElement | null;
                  const val = el?.value;
                  if (val?.trim()) toast.info(`Estimating: "${val}" (connect AI backend)`);
                }}>Estimate <ArrowRight className="h-3 w-3 ml-1" /></Button>
              </div>
            </div>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
