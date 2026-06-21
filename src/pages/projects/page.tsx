import { useState } from "react";
import { motion } from "motion/react";
import { Plus, GitBranch, Upload, Folder, Clock, Star, Search, Grid3X3, List } from "lucide-react";
import { Button } from "@/components/ui/button.tsx";
import { Input } from "@/components/ui/input.tsx";
import { Card } from "@/components/ui/card.tsx";
import { Badge } from "@/components/ui/badge.tsx";
import { Link } from "react-router-dom";

// TODO: Replace with data from your API — GET /api/projects
const ALL_PROJECTS = [
  { id: "1", name: "E-Commerce Platform", language: "TypeScript", lastEdited: "2 hours ago", starred: true, status: "active" },
  { id: "2", name: "AI Chat Bot", language: "Python", lastEdited: "Yesterday", starred: false, status: "active" },
  { id: "3", name: "Portfolio Website", language: "React", lastEdited: "3 days ago", starred: true, status: "archived" },
  { id: "4", name: "REST API Service", language: "Node.js", lastEdited: "1 week ago", starred: false, status: "active" },
  { id: "5", name: "Mobile App Backend", language: "Python", lastEdited: "2 weeks ago", starred: false, status: "active" },
  { id: "6", name: "Data Pipeline", language: "TypeScript", lastEdited: "1 month ago", starred: false, status: "archived" },
];

const LANG_COLORS: Record<string, string> = {
  TypeScript: "bg-blue-500/20 text-blue-400",
  Python: "bg-yellow-500/20 text-yellow-400",
  React: "bg-cyan-500/20 text-cyan-400",
  "Node.js": "bg-green-500/20 text-green-400",
};

export default function ProjectsPage() {
  const [search, setSearch] = useState("");
  const [view, setView] = useState<"grid" | "list">("grid");
  const filtered = ALL_PROJECTS.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Projects</h1>
        <Link to="/chat"><Button size="sm" className="gap-2 cursor-pointer"><Plus className="h-4 w-4" /> New Project</Button></Link>
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="flex items-center gap-3">
        <div className="relative flex-1 max-w-sm"><Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" /><Input placeholder="Search projects..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} /></div>
        <div className="flex gap-1">
          <Button variant={view === "grid" ? "secondary" : "ghost"} size="sm" className="px-2 cursor-pointer" onClick={() => setView("grid")}><Grid3X3 className="h-4 w-4" /></Button>
          <Button variant={view === "list" ? "secondary" : "ghost"} size="sm" className="px-2 cursor-pointer" onClick={() => setView("list")}><List className="h-4 w-4" /></Button>
        </div>
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }} className="flex gap-3">
        <Link to="/chat"><Button variant="secondary" size="sm" className="gap-2 cursor-pointer"><GitBranch className="h-4 w-4" /> Clone from GitHub</Button></Link>
        <Link to="/chat"><Button variant="secondary" size="sm" className="gap-2 cursor-pointer"><Upload className="h-4 w-4" /> Import Files</Button></Link>
      </motion.div>
      <div className={view === "grid" ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4" : "space-y-2"}>
        {filtered.map((proj, i) => (
          <motion.div key={proj.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
            <Link to="/chat">
              <Card className={`hover:border-primary/50 transition-colors cursor-pointer group ${view === "list" ? "p-3 flex items-center gap-4" : "p-4"}`}>
                <div className={view === "list" ? "flex items-center gap-3 flex-1 min-w-0" : ""}>
                  <div className={`flex items-center justify-center rounded-lg bg-secondary ${view === "list" ? "h-8 w-8 flex-shrink-0" : "h-10 w-10 mb-3"}`}><Folder className="h-4 w-4 text-muted-foreground" /></div>
                  <div className="min-w-0"><div className="font-medium text-sm group-hover:text-primary transition-colors truncate">{proj.name}</div><div className="flex items-center gap-2 mt-1"><Badge className={`text-xs px-1.5 py-0 ${LANG_COLORS[proj.language] ?? "bg-secondary text-muted-foreground"}`} variant="secondary">{proj.language}</Badge>{proj.status === "archived" && <Badge variant="secondary" className="text-xs px-1.5 py-0">archived</Badge>}</div></div>
                </div>
                <div className={`flex items-center gap-3 ${view === "list" ? "ml-auto flex-shrink-0" : "mt-3"}`}>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground"><Clock className="h-3 w-3" />{proj.lastEdited}</div>
                  {proj.starred && <Star className="h-4 w-4 text-yellow-400 fill-yellow-400 flex-shrink-0" />}
                </div>
              </Card>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
