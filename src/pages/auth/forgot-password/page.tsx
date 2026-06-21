import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { Bot, ArrowLeft, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button.tsx";
import { Input } from "@/components/ui/input.tsx";
import { Label } from "@/components/ui/label.tsx";
import { Card } from "@/components/ui/card.tsx";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Connect to your auth API — POST /api/auth/forgot-password with { email }
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-sm">
        <div className="text-center mb-6">
          <Link to="/" className="inline-flex items-center gap-2 cursor-pointer"><div className="h-8 w-8 flex items-center justify-center rounded-lg bg-primary"><Bot className="h-5 w-5 text-primary-foreground" /></div><span className="text-xl font-bold">AsaPhAI</span></Link>
        </div>
        <Card className="p-6">
          {submitted ? (
            <div className="text-center py-6"><CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-3" /><h3 className="font-semibold mb-1">Check your email</h3><p className="text-sm text-muted-foreground">We sent a reset link to <strong>{email}</strong></p></div>
          ) : (
            <><h2 className="text-xl font-semibold mb-1">Reset password</h2><p className="text-sm text-muted-foreground mb-5">Enter your email and we'll send you a reset link.</p>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5"><Label htmlFor="email">Email</Label><Input id="email" type="email" placeholder="example@gmail.com" value={email} onChange={(e) => setEmail(e.target.value)} required /></div>
              <Button type="submit" className="w-full cursor-pointer">Send Reset Link</Button>
            </form></>
          )}
        </Card>
        <div className="text-center mt-4"><Link to="/login" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground cursor-pointer"><ArrowLeft className="h-4 w-4" /> Back to login</Link></div>
      </motion.div>
    </div>
  );
}
