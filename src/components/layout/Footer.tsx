import { Link } from "react-router-dom";
import { Bot, Code2, AtSign, ExternalLink } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config.ts";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <Bot className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold tracking-tight">{SITE_CONFIG.name}</span>
            </div>
            <p className="text-sm text-muted-foreground max-w-xs">{SITE_CONFIG.description}</p>
            <div className="flex gap-3 mt-4">
              <a href={SITE_CONFIG.social.github} target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer"><Code2 className="h-5 w-5" /></a>
              <a href={SITE_CONFIG.social.twitter} target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer"><AtSign className="h-5 w-5" /></a>
              <a href={SITE_CONFIG.social.linkedin} target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer"><ExternalLink className="h-5 w-5" /></a>
            </div>
          </div>
          <div>
            <h4 className="text-sm font-semibold mb-3">Product</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/" className="hover:text-foreground cursor-pointer">Home</Link></li>
              <li><Link to="/about" className="hover:text-foreground cursor-pointer">About</Link></li>
              <li><Link to="/dashboard" className="hover:text-foreground cursor-pointer">Dashboard</Link></li>
              <li><Link to="/chat" className="hover:text-foreground cursor-pointer">AI Chat</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold mb-3">Company</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/about" className="hover:text-foreground cursor-pointer">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-foreground cursor-pointer">Contact</Link></li>
              <li><a href="#" className="hover:text-foreground cursor-pointer">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-foreground cursor-pointer">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-6 border-t border-border text-center text-sm text-muted-foreground">
          &copy; {year} {SITE_CONFIG.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
