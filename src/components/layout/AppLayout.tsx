import { useState } from "react";
import { Link, useLocation, Outlet } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import {
  Bot, LayoutDashboard, MessageSquare, FolderOpen, Settings, User,
  Menu, X, LogOut, ChevronRight, FlaskConical,
} from "lucide-react";
import { cn } from "@/lib/utils.ts";
import { Button } from "@/components/ui/button.tsx";

const NAV_ITEMS = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
  { icon: MessageSquare, label: "AI Chat", href: "/chat" },
  { icon: FolderOpen, label: "Projects", href: "/projects" },
  { icon: FlaskConical, label: "Research", href: "/research" },
  { icon: Settings, label: "Settings", href: "/settings" },
  { icon: User, label: "Profile", href: "/profile" },
];

const MOCK_USER = { name: "Alex Developer", email: "alex@example.com", avatar: "AD" };

export default function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  const handleLogout = () => {
    window.location.href = "/";
  };

  const NavLinks = () => (
    <>
      {NAV_ITEMS.map((item) => {
        const active = location.pathname === item.href;
        return (
          <Link key={item.href} to={item.href} onClick={() => setSidebarOpen(false)}
            className={cn(
              "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer",
              active ? "bg-primary/20 text-primary" : "text-muted-foreground hover:bg-secondary hover:text-foreground"
            )}
          >
            <item.icon className="h-4 w-4 flex-shrink-0" />
            {item.label}
            {active && <ChevronRight className="h-3 w-3 ml-auto" />}
          </Link>
        );
      })}
    </>
  );

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <aside className="hidden md:flex md:w-60 flex-col border-r border-border bg-sidebar flex-shrink-0">
        <div className="flex items-center gap-2 px-4 h-14 border-b border-border">
          <div className="h-7 w-7 flex items-center justify-center rounded-lg bg-primary">
            <Bot className="h-4 w-4 text-primary-foreground" />
          </div>
          <span className="font-bold tracking-tight">AsaPhAI</span>
        </div>
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto"><NavLinks /></nav>
        <div className="p-3 border-t border-border">
          <div className="flex items-center gap-2 px-2 py-2 rounded-lg">
            <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold text-primary flex-shrink-0">{MOCK_USER.avatar}</div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium truncate">{MOCK_USER.name}</div>
              <div className="text-xs text-muted-foreground truncate">{MOCK_USER.email}</div>
            </div>
          </div>
          <Button variant="ghost" size="sm" className="w-full justify-start gap-2 mt-1 text-muted-foreground cursor-pointer" onClick={handleLogout}>
            <LogOut className="h-4 w-4" /> Sign out
          </Button>
        </div>
      </aside>

      <div className="md:hidden fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 h-14 border-b border-border bg-sidebar">
        <div className="flex items-center gap-2">
          <div className="h-7 w-7 flex items-center justify-center rounded-lg bg-primary"><Bot className="h-4 w-4 text-primary-foreground" /></div>
          <span className="font-bold">AsaPhAI</span>
        </div>
        <button className="cursor-pointer text-muted-foreground" onClick={() => setSidebarOpen(true)}><Menu className="h-5 w-5" /></button>
      </div>

      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="md:hidden fixed inset-0 z-40 bg-black/60" onClick={() => setSidebarOpen(false)} />
            <motion.aside initial={{ x: -280 }} animate={{ x: 0 }} exit={{ x: -280 }} transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="md:hidden fixed left-0 top-0 bottom-0 z-50 w-64 flex flex-col bg-sidebar border-r border-border">
              <div className="flex items-center justify-between px-4 h-14 border-b border-border">
                <div className="flex items-center gap-2">
                  <div className="h-7 w-7 flex items-center justify-center rounded-lg bg-primary"><Bot className="h-4 w-4 text-primary-foreground" /></div>
                  <span className="font-bold">AsaPhAI</span>
                </div>
                <button className="cursor-pointer text-muted-foreground" onClick={() => setSidebarOpen(false)}><X className="h-5 w-5" /></button>
              </div>
              <nav className="flex-1 p-3 space-y-1 overflow-y-auto"><NavLinks /></nav>
              <div className="p-3 border-t border-border">
                <Button variant="ghost" size="sm" className="w-full justify-start gap-2 text-muted-foreground cursor-pointer" onClick={handleLogout}>
                  <LogOut className="h-4 w-4" /> Sign out
                </Button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <main className="flex-1 overflow-auto md:pt-0 pt-14"><Outlet /></main>
    </div>
  );
}
