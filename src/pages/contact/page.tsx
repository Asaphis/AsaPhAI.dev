import { useState } from "react";
import { motion } from "motion/react";
import { Send, Mail, Code2, AtSign, ExternalLink, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button.tsx";
import { Input } from "@/components/ui/input.tsx";
import { Label } from "@/components/ui/label.tsx";
import { Card } from "@/components/ui/card.tsx";
import Header from "@/components/layout/Header.tsx";
import Footer from "@/components/layout/Footer.tsx";
import { SITE_CONFIG } from "@/lib/site-config.ts";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Connect to your API — POST /api/contact with form data
    console.log("Contact form data:", form);
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <section className="pt-32 pb-20 px-4">
        <div className="mx-auto max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">Get in touch</h1>
            <p className="mt-3 text-muted-foreground">Have a question or want to work together?</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }} className="md:col-span-2 space-y-6">
              <Card className="p-5">
                <div className="flex items-center gap-3 mb-2"><Mail className="h-5 w-5 text-primary" /><span className="font-medium">Email</span></div>
                <a href={`mailto:${SITE_CONFIG.email}`} className="text-sm text-muted-foreground hover:text-foreground">{SITE_CONFIG.email}</a>
              </Card>
              <div>
                <p className="text-sm font-medium mb-3">Follow us</p>
                <div className="flex gap-3">
                  <a href={SITE_CONFIG.social.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground cursor-pointer"><Code2 className="h-4 w-4" /> GitHub</a>
                  <a href={SITE_CONFIG.social.twitter} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground cursor-pointer"><AtSign className="h-4 w-4" /> Twitter</a>
                  <a href={SITE_CONFIG.social.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground cursor-pointer"><ExternalLink className="h-4 w-4" /> LinkedIn</a>
                </div>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 }} className="md:col-span-3">
              <Card className="p-6">
                {submitted ? (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <CheckCircle className="h-12 w-12 text-green-500 mb-4" />
                    <h3 className="font-semibold text-lg">Message sent!</h3>
                    <p className="text-sm text-muted-foreground mt-1">We'll get back to you within 24 hours.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5"><Label htmlFor="name">Name</Label><Input id="name" placeholder="John Smith" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required /></div>
                      <div className="space-y-1.5"><Label htmlFor="email">Email</Label><Input id="email" type="email" placeholder="example@gmail.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required /></div>
                    </div>
                    <div className="space-y-1.5"><Label htmlFor="subject">Subject</Label><Input id="subject" placeholder="How can we help?" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} required /></div>
                    <div className="space-y-1.5">
                      <Label htmlFor="message">Message</Label>
                      <textarea id="message" rows={5} placeholder="Tell us more..." value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required className="w-full rounded-md border border-input bg-input px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none" />
                    </div>
                    <Button type="submit" className="w-full gap-2 cursor-pointer">Send Message <Send className="h-4 w-4" /></Button>
                  </form>
                )}
              </Card>
            </motion.div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
