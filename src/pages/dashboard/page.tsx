import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { Plus, GitBranch, Upload, Clock, Folder, ArrowRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button.tsx";
import { Card } from "@/components/ui/card.tsx";
import { Badge } from "@/components/ui/badge.tsx";

// TODO: Replace with data from your API — GET /api/projects
const MOCK_PROJECTS = [
  { id: "1", name: "E-Commerce Platform", language: "TypeScript", lastEdited: "2 hours ago", starred: true },
  { id: "2", name: "AI Chat Bot", language: "Python", lastEdited: "Yesterday", starred: false },
  { id: "3", name: "Portfolio Website", language: "React", lastEdited: "3 days ago", starred: true },
  { id: "4", name: "REST API Service", language: "Node.js", lastEdited: "1 week ago", starred: false },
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

const MOCK_USER = { name: "Alex" };

export default function DashboardPage() {
  const [projects] = useState(MOCK_PROJECTS);
  return (
    <div className="p-6 max-w-6xl mx-auto space-y-8">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold">Welcome back, {/* TODO: Replace with user name from your auth context */}{MOCK_USER.name} 👋</h1>
        <p className="text-muted-foreground text-sm mt-1">What would you like to build today?</p>
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
        <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {QUICK_ACTIONS.map((action) => (
            <Link key={action.label} to={action.href}>
              <Card className="p-4 hover:border-primary/50 transition-colors cursor-pointer group flex items-center gap-4">
                <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary/20 transition-colors flex-shrink-0"><action.icon className="h-5 w-5" /></div>
                <div className="min-w-0"><div className="font-medium text-sm">{action.label}</div><div className="text-xs text-muted-foreground">{action.desc}</div></div>
                <ArrowRight className="h-4 w-4 text-muted-foreground ml-auto flex-shrink-0 group-hover:text-primary transition-colors" />
              </Card>
            </Link>
          ))}
        </div>
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Recent Projects</h2>
          <Link to="/projects"><Button variant="ghost" size="sm" className="text-xs cursor-pointer">View all</Button></Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {projects.map((proj, i) => (
            <motion.div key={proj.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.05 }}>
              <Link to="/chat">
                <Card className="p-4 hover:border-primary/50 transition-colors cursor-pointer group">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="h-9 w-9 flex items-center justify-center rounded-lg bg-secondary"><Folder className="h-4 w-4 text-muted-foreground" /></div>
                      <div><div className="font-medium text-sm group-hover:text-primary transition-colors">{proj.name}</div><div className="flex items-center gap-2 mt-1"><Badge className={`text-xs px-1.5 py-0 ${LANG_COLORS[proj.language] ?? "bg-secondary text-muted-foreground"}`} variant="secondary">{proj.language}</Badge></div></div>
                    </div>
                    {proj.starred && <Star className="h-4 w-4 text-yellow-400 fill-yellow-400 flex-shrink-0" />}
                  </div>
                  <div className="flex items-center gap-1 mt-3 text-xs text-muted-foreground"><Clock className="h-3 w-3" />{proj.lastEdited}</div>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
