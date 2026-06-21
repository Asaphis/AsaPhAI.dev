import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { Bot, Code2, Terminal, GitBranch, Eye, Layers, Upload, Sparkles, ArrowRight, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button.tsx";
import { Card } from "@/components/ui/card.tsx";
import Header from "@/components/layout/Header.tsx";
import Footer from "@/components/layout/Footer.tsx";
import { FEATURES, HOW_IT_WORKS, TESTIMONIALS } from "@/lib/site-config.ts";

const ICON_MAP: Record<string, React.ReactNode> = {
  Bot: <Bot className="h-6 w-6" />,
  Code2: <Code2 className="h-6 w-6" />,
  Terminal: <Terminal className="h-6 w-6" />,
  GitBranch: <GitBranch className="h-6 w-6" />,
  Eye: <Eye className="h-6 w-6" />,
  Layers: <Layers className="h-6 w-6" />,
  Upload: <Upload className="h-6 w-6" />,
  Sparkles: <Sparkles className="h-6 w-6" />,
};

const HIGHLIGHTS = ["No setup required", "Works in the browser", "Connect your own AI backend"];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <section className="relative pt-32 pb-20 px-4 overflow-hidden">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-[600px] w-[600px] rounded-full bg-primary/10 blur-[120px]" />
          <div className="absolute top-60 left-10 h-[300px] w-[300px] rounded-full bg-accent/10 blur-[100px]" />
        </div>
        <div className="relative mx-auto max-w-5xl text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm text-primary mb-6">
              <Sparkles className="h-3.5 w-3.5" />AI-Powered Development Environment
            </div>
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }} className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-balance leading-[1.1]">
            Code Smarter with{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">AsaPhAI</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }} className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
            Build, code, and deploy with the power of AI at your fingertips. Chat with AI, edit code, run terminals, and preview — all in one place.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }} className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/signup"><Button size="lg" className="gap-2 cursor-pointer">Get Started Free <ArrowRight className="h-4 w-4" /></Button></Link>
            <Link to="/chat"><Button size="lg" variant="secondary" className="gap-2 cursor-pointer">Try the Interface</Button></Link>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.5 }} className="mt-6 flex flex-wrap justify-center gap-4">
            {HIGHLIGHTS.map((h) => (
              <div key={h} className="flex items-center gap-1.5 text-sm text-muted-foreground">
                <CheckCircle className="h-4 w-4 text-primary" />{h}
              </div>
            ))}
          </motion.div>
        </div>
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.4 }} className="relative mx-auto mt-16 max-w-5xl">
          <div className="rounded-2xl border border-border bg-card overflow-hidden shadow-2xl shadow-primary/10">
            <div className="flex items-center gap-2 border-b border-border px-4 py-3 bg-secondary/50">
              <div className="h-3 w-3 rounded-full bg-destructive/70" />
              <div className="h-3 w-3 rounded-full bg-yellow-500/70" />
              <div className="h-3 w-3 rounded-full bg-green-500/70" />
              <div className="ml-4 flex-1 rounded-md bg-background/50 px-3 py-1 text-xs text-muted-foreground text-center">asaphai.dev/chat</div>
            </div>
            <div className="grid grid-cols-5 h-64 sm:h-96">
              <div className="col-span-1 border-r border-border bg-sidebar p-3 space-y-2">
                {["index.tsx", "app.css", "utils.ts", "api.ts"].map((f, i) => (
                  <div key={f} className={`text-xs px-2 py-1.5 rounded cursor-pointer truncate ${i === 0 ? "bg-primary/20 text-primary" : "text-muted-foreground hover:text-foreground"}`}>{f}</div>
                ))}
              </div>
              <div className="col-span-2 border-r border-border bg-background p-3 font-mono text-xs overflow-hidden">
                <div className="text-muted-foreground space-y-1">
                  <div><span className="text-primary">import</span> React <span className="text-primary">from</span> <span className="text-green-400">'react'</span></div>
                  <div className="mt-1"><span className="text-primary">export default function</span> <span className="text-yellow-400">App</span>() {'{'}</div>
                  <div className="ml-4"><span className="text-primary">return</span> (</div>
                  <div className="ml-8 text-blue-400">{"<div>"}</div>
                  <div className="ml-10 text-muted-foreground/60">{"// AI generated"}</div>
                  <div className="ml-10">Hello, World!</div>
                  <div className="ml-8 text-blue-400">{"</div>"}</div>
                  <div className="ml-4">)</div>
                  <div>{'}'}</div>
                </div>
              </div>
              <div className="col-span-2 flex flex-col bg-card p-3 gap-2">
                <div className="flex-1 space-y-2 overflow-hidden">
                  <div className="flex gap-2"><div className="h-6 w-6 rounded-full bg-primary flex-shrink-0 flex items-center justify-center"><Bot className="h-3 w-3 text-primary-foreground" /></div><div className="rounded-lg bg-secondary px-2.5 py-1.5 text-xs text-foreground max-w-[80%]">Hello! How can I help you build today?</div></div>
                  <div className="flex gap-2 justify-end"><div className="rounded-lg bg-primary/20 px-2.5 py-1.5 text-xs text-primary max-w-[80%]">Create a React component</div></div>
                  <div className="flex gap-2"><div className="h-6 w-6 rounded-full bg-primary flex-shrink-0 flex items-center justify-center"><Bot className="h-3 w-3 text-primary-foreground" /></div><div className="rounded-lg bg-secondary px-2.5 py-1.5 text-xs text-foreground max-w-[80%]">Sure! Here's a component...</div></div>
                </div>
                <div className="rounded-lg border border-border bg-input px-2.5 py-1.5 text-xs text-muted-foreground">Ask AI anything...</div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>
      <section className="py-20 px-4">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Everything you need to build faster</h2>
            <p className="mt-3 text-muted-foreground max-w-xl mx-auto">A complete development environment powered by AI — right in your browser.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {FEATURES.map((feat, i) => (
              <motion.div key={feat.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.05 }}>
                <Card className="p-5 h-full hover:border-primary/50 transition-colors group">
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary/20 transition-colors">{ICON_MAP[feat.icon]}</div>
                  <h3 className="font-semibold text-sm mb-1">{feat.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{feat.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-20 px-4 bg-card/30">
        <div className="mx-auto max-w-5xl">
          <div className="text-center mb-12"><h2 className="text-3xl sm:text-4xl font-bold tracking-tight">How it works</h2><p className="mt-3 text-muted-foreground">Three steps to building with AI</p></div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {HOW_IT_WORKS.map((step, i) => (
              <motion.div key={step.step} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.1 }} className="text-center">
                <div className="text-6xl font-black text-primary/20 leading-none mb-4">{step.step}</div>
                <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-20 px-4">
        <div className="mx-auto max-w-5xl">
          <div className="text-center mb-12"><h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Loved by developers</h2></div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <motion.div key={t.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.1 }}>
                <Card className="p-6 h-full flex flex-col">
                  <p className="text-sm text-muted-foreground flex-1 italic">"{t.quote}"</p>
                  <div className="mt-4 flex items-center gap-3">
                    <div className="h-9 w-9 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold text-primary">{t.avatar}</div>
                    <div><div className="text-sm font-semibold">{t.name}</div><div className="text-xs text-muted-foreground">{t.role}</div></div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-20 px-4">
        <div className="mx-auto max-w-3xl text-center">
          <div className="rounded-2xl border border-primary/20 bg-primary/5 p-10">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">Ready to build smarter?</h2>
            <p className="text-muted-foreground mb-8">Connect your own AI backend and start building with AsaPhAI today.</p>
            <Link to="/signup"><Button size="lg" className="gap-2 cursor-pointer">Get Started Free <ArrowRight className="h-4 w-4" /></Button></Link>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
