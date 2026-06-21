import { motion } from "motion/react";
import { Users, Target, Zap } from "lucide-react";
import { Card } from "@/components/ui/card.tsx";
import Header from "@/components/layout/Header.tsx";
import Footer from "@/components/layout/Footer.tsx";

const TEAM = [
  { name: "Alex Rivera", role: "Co-Founder & CEO", avatar: "AR", bio: "Former engineer at major tech companies, passionate about AI-assisted development." },
  { name: "Jamie Park", role: "Co-Founder & CTO", avatar: "JP", bio: "Full-stack developer with expertise in AI/ML and developer tooling." },
  { name: "Sam Torres", role: "Head of Design", avatar: "ST", bio: "UX expert focused on making complex tools feel simple and intuitive." },
  { name: "Morgan Lee", role: "Lead Engineer", avatar: "ML", bio: "Open-source contributor and performance optimization specialist." },
];

const TIMELINE = [
  { year: "2023", event: "AsaPhAI founded with a vision to transform developer workflows" },
  { year: "2024 Q1", event: "Beta launch with Monaco editor and AI chat integration" },
  { year: "2024 Q3", event: "Terminal and live preview panels released" },
  { year: "2025", event: "Full platform launch with project management and Git integration" },
];

const VALUES = [
  { icon: <Users className="h-6 w-6" />, title: "Developer First", description: "Every decision starts with how it improves the developer experience." },
  { icon: <Target className="h-6 w-6" />, title: "Precision Over Speed", description: "We build reliable, accurate tools — not just fast ones." },
  { icon: <Zap className="h-6 w-6" />, title: "Open by Default", description: "Our platform is designed to connect to any backend you choose." },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <section className="pt-32 pb-16 px-4">
        <div className="mx-auto max-w-3xl text-center">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl sm:text-5xl font-bold tracking-tight">About AsaPhAI</motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mt-4 text-lg text-muted-foreground text-balance">We're building the AI-native IDE — a place where developers and AI work together seamlessly.</motion.p>
        </div>
      </section>
      <section className="py-16 px-4 bg-card/30">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-bold mb-8 text-center">Our Mission</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {VALUES.map((v, i) => (
              <motion.div key={v.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <Card className="p-6 text-center">
                  <div className="mx-auto mb-3 h-12 w-12 flex items-center justify-center rounded-full bg-primary/10 text-primary">{v.icon}</div>
                  <h3 className="font-semibold mb-2">{v.title}</h3>
                  <p className="text-sm text-muted-foreground">{v.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-16 px-4">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-bold mb-8 text-center">The Team</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {TEAM.map((member, i) => (
              <motion.div key={member.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <Card className="p-5 flex items-start gap-4">
                  <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center text-sm font-bold text-primary flex-shrink-0">{member.avatar}</div>
                  <div><div className="font-semibold">{member.name}</div><div className="text-xs text-primary mb-1">{member.role}</div><p className="text-sm text-muted-foreground">{member.bio}</p></div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-16 px-4 bg-card/30">
        <div className="mx-auto max-w-2xl">
          <h2 className="text-2xl font-bold mb-8 text-center">Key Milestones</h2>
          <div className="relative border-l border-primary/30 pl-6 space-y-8">
            {TIMELINE.map((item, i) => (
              <motion.div key={item.year} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="relative">
                <div className="absolute -left-[27px] h-3 w-3 rounded-full bg-primary" />
                <div className="text-xs font-bold text-primary mb-1">{item.year}</div>
                <p className="text-sm text-muted-foreground">{item.event}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
