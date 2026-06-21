import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Plus, GitBranch, Upload, Folder, Clock, Star, Search, Grid3X3, List,
  Zap, Settings2, Layout, ShoppingCart, BarChart2, FileText, Globe,
  Smartphone, X, GitMerge,
} from "lucide-react";
import { Button } from "@/components/ui/button.tsx";
import { Input } from "@/components/ui/input.tsx";
import { Card } from "@/components/ui/card.tsx";
import { Badge } from "@/components/ui/badge.tsx";
import { Link } from "react-router-dom";
import { toast } from "sonner";

const ALL_PROJECTS = [
  { id: "1", name: "E-Commerce Platform", language: "TypeScript", lastEdited: "2 hours ago", starred: true, status: "active", health: 92, commits: 34 },
  { id: "2", name: "AI Chat Bot", language: "Python", lastEdited: "Yesterday", starred: false, status: "active", health: 78, commits: 18 },
  { id: "3", name: "Portfolio Website", language: "React", lastEdited: "3 days ago", starred: true, status: "archived", health: 100, commits: 7 },
  { id: "4", name: "REST API Service", language: "Node.js", lastEdited: "1 week ago", starred: false, status: "active", health: 65, commits: 52 },
  { id: "5", name: "Mobile App Backend", language: "Python", lastEdited: "2 weeks ago", starred: false, status: "active", health: 85, commits: 23 },
  { id: "6", name: "Data Pipeline", language: "TypeScript", lastEdited: "1 month ago", starred: false, status: "archived", health: 70, commits: 11 },
];

const LANG_COLORS: Record<string, string> = {
  TypeScript: "bg-blue-500/20 text-blue-400",
  Python: "bg-yellow-500/20 text-yellow-400",
  React: "bg-cyan-500/20 text-cyan-400",
  "Node.js": "bg-green-500/20 text-green-400",
};

const PROJECT_TEMPLATES = [
  { id: "ecommerce", label: "E-Commerce Store", icon: ShoppingCart, desc: "Full-stack shop with cart & checkout", tags: ["React", "Node.js"] },
  { id: "dashboard", label: "Admin Dashboard", icon: BarChart2, desc: "Analytics, tables, and data visualization", tags: ["TypeScript", "Recharts"] },
  { id: "blog", label: "Blog / CMS", icon: FileText, desc: "Content management with rich text editor", tags: ["React", "MDX"] },
  { id: "landing", label: "Landing Page", icon: Globe, desc: "Marketing page with animations and CTA", tags: ["React", "Tailwind"] },
  { id: "pwa", label: "Progressive Web App", icon: Smartphone, desc: "Installable PWA with offline support", tags: ["React", "Service Worker"] },
  { id: "saas", label: "SaaS Starter", icon: Layout, desc: "Auth, billing, dashboard, and settings", tags: ["TypeScript", "Auth"] },
];

function HealthBar({ value }: { value: number }) {
  const color = value >= 90 ? "bg-green-400" : value >= 70 ? "bg-amber-400" : "bg-destructive";
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex-1 h-1.5 rounded-full bg-secondary overflow-hidden">
        <div className={`h-full rounded-full ${color}`} style={{ width: `${value}%` }} />
      </div>
      <span className="text-xs text-muted-foreground tabular-nums">{value}%</span>
    </div>
  );
}

export default function ProjectsPage() {
  const [search, setSearch] = useState("");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [showTemplates, setShowTemplates] = useState(false);
  const [globalSearch, setGlobalSearch] = useState("");
  const [showGlobalSearch, setShowGlobalSearch] = useState(false);

  const filtered = ALL_PROJECTS.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Projects</h1>
        <div className="flex gap-2">
          <Button variant="secondary" size="sm" className="gap-2 cursor-pointer hidden sm:flex" onClick={() => setShowGlobalSearch((v) => !v)}>
            <Search className="h-4 w-4" /> Search All
          </Button>
          <Button size="sm" className="gap-2 cursor-pointer" onClick={() => setShowTemplates((v) => !v)}>
            <Plus className="h-4 w-4" /> New Project
          </Button>
        </div>
      </motion.div>

      <AnimatePresence>
        {showGlobalSearch && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
            <div className="rounded-xl border border-border bg-card p-4 space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold">Cross-Project Code Search</p>
                <button className="cursor-pointer text-muted-foreground" onClick={() => setShowGlobalSearch(false)}><X className="h-4 w-4" /></button>
              </div>
              <div className="flex gap-2">
                <Input
                  placeholder='Search by intent e.g. "where is authentication handled?"'
                  value={globalSearch}
                  onChange={(e) => setGlobalSearch(e.target.value)}
                  onKeyDown={(e) => { if (e.key === "Enter" && globalSearch.trim()) toast.info(`Semantic search: "${globalSearch}" (connect backend)`); }}
                />
                <Button className="cursor-pointer" onClick={() => globalSearch.trim() && toast.info(`Searching: "${globalSearch}" (connect backend)`)}>Search</Button>
              </div>
              <p className="text-xs text-muted-foreground">Powered by semantic code search — finds code by meaning, not just keywords.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showTemplates && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
            <div className="rounded-xl border border-border bg-card p-4 space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold">Project Templates</p>
                <button className="cursor-pointer text-muted-foreground" onClick={() => setShowTemplates(false)}><X className="h-4 w-4" /></button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {PROJECT_TEMPLATES.map((t) => (
                  <button key={t.id} onClick={() => { setShowTemplates(false); toast.success(`Creating "${t.label}" project… (connect your API)`); }}
                    className="text-left rounded-lg border border-border hover:border-primary/50 p-3 transition-colors cursor-pointer group">
                    <div className="flex items-center gap-2 mb-1.5">
                      <div className="h-7 w-7 rounded-md bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                        <t.icon className="h-4 w-4 text-primary" />
                      </div>
                      <span className="text-sm font-medium">{t.label}</span>
                    </div>
                    <p className="text-xs text-muted-foreground mb-2">{t.desc}</p>
                    <div className="flex flex-wrap gap-1">
                      {t.tags.map((tag) => <Badge key={tag} variant="secondary" className="text-[10px] px-1.5 py-0">{tag}</Badge>)}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="flex items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search projects..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <div className="flex gap-1">
          <Button variant={view === "grid" ? "secondary" : "ghost"} size="sm" className="px-2 cursor-pointer" onClick={() => setView("grid")}><Grid3X3 className="h-4 w-4" /></Button>
          <Button variant={view === "list" ? "secondary" : "ghost"} size="sm" className="px-2 cursor-pointer" onClick={() => setView("list")}><List className="h-4 w-4" /></Button>
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }} className="flex flex-wrap gap-3">
        <Link to="/chat"><Button variant="secondary" size="sm" className="gap-2 cursor-pointer"><GitBranch className="h-4 w-4" /> Clone from GitHub</Button></Link>
        <Link to="/chat"><Button variant="secondary" size="sm" className="gap-2 cursor-pointer"><Upload className="h-4 w-4" /> Import Files</Button></Link>
        <Button variant="secondary" size="sm" className="gap-2 cursor-pointer" onClick={() => toast.info("Migration wizard: connect your backend")}><GitMerge className="h-4 w-4" /> Migrate Project</Button>
      </motion.div>

      <div className={view === "grid" ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4" : "space-y-2"}>
        {filtered.map((proj, i) => (
          <motion.div key={proj.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
            <Link to="/chat">
              <Card className={`hover:border-primary/50 transition-colors cursor-pointer group ${view === "list" ? "p-3 flex items-center gap-4" : "p-4"}`}>
                <div className={view === "list" ? "flex items-center gap-3 flex-1 min-w-0" : ""}>
                  <div className={`flex items-center justify-center rounded-lg bg-secondary ${view === "list" ? "h-8 w-8 flex-shrink-0" : "h-10 w-10 mb-3"}`}>
                    <Folder className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="font-medium text-sm group-hover:text-primary transition-colors truncate">{proj.name}</div>
                    <div className="flex items-center gap-2 mt-1 flex-wrap">
                      <Badge className={`text-xs px-1.5 py-0 ${LANG_COLORS[proj.language] ?? "bg-secondary text-muted-foreground"}`} variant="secondary">{proj.language}</Badge>
                      {proj.status === "archived" && <Badge variant="secondary" className="text-xs px-1.5 py-0">archived</Badge>}
                    </div>
                    {view === "grid" && <div className="mt-3"><p className="text-xs text-muted-foreground mb-1">Health</p><HealthBar value={proj.health} /></div>}
                  </div>
                </div>
                <div className={`flex items-center gap-3 ${view === "list" ? "ml-auto flex-shrink-0" : "mt-3"}`}>
                  {view === "list" && <div className="hidden md:flex flex-col items-end gap-1"><span className="text-xs text-muted-foreground">{proj.commits} commits</span><HealthBar value={proj.health} /></div>}
                  <div className="flex items-center gap-1 text-xs text-muted-foreground"><Clock className="h-3 w-3" />{proj.lastEdited}</div>
                  {proj.starred && <Star className="h-4 w-4 text-yellow-400 fill-yellow-400 flex-shrink-0" />}
                  {view === "grid" && <button className="ml-auto cursor-pointer text-muted-foreground hover:text-foreground transition-colors" onClick={(e) => { e.preventDefault(); toast.info("Project settings: connect your API"); }} title="Project settings"><Settings2 className="h-3.5 w-3.5" /></button>}
                </div>
              </Card>
            </Link>
          </motion.div>
        ))}
      </div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: "Total Projects", value: ALL_PROJECTS.length, icon: Folder },
            { label: "Active", value: ALL_PROJECTS.filter((p) => p.status === "active").length, icon: Zap },
            { label: "Avg. Health", value: `${Math.round(ALL_PROJECTS.reduce((s, p) => s + p.health, 0) / ALL_PROJECTS.length)}%`, icon: BarChart2 },
            { label: "Total Commits", value: ALL_PROJECTS.reduce((s, p) => s + p.commits, 0), icon: GitBranch },
          ].map((stat) => (
            <Card key={stat.label} className="p-4 flex items-center gap-3">
              <div className="h-9 w-9 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <stat.icon className="h-4 w-4 text-primary" />
              </div>
              <div>
                <div className="text-lg font-bold">{stat.value}</div>
                <div className="text-xs text-muted-foreground">{stat.label}</div>
              </div>
            </Card>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
