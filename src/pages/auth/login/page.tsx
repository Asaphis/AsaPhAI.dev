import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { Eye, EyeOff, Bot, Code2 } from "lucide-react";
import { Button } from "@/components/ui/button.tsx";
import { Input } from "@/components/ui/input.tsx";
import { Label } from "@/components/ui/label.tsx";
import { Card } from "@/components/ui/card.tsx";

export default function LoginPage() {
  const [showPass, setShowPass] = useState(false);
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Connect to your auth API — POST /api/auth/login with { email, password }
    navigate("/dashboard");
  };

  const handleOAuth = (provider: string) => {
    // TODO: Connect to your OAuth provider — redirect to /api/auth/${provider}
    console.log("OAuth login with:", provider);
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="pointer-events-none fixed inset-0 overflow-hidden"><div className="absolute -top-40 left-1/2 -translate-x-1/2 h-[400px] w-[400px] rounded-full bg-primary/10 blur-[100px]" /></div>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-sm relative">
        <div className="text-center mb-6">
          <Link to="/" className="inline-flex items-center gap-2 cursor-pointer">
            <div className="h-8 w-8 flex items-center justify-center rounded-lg bg-primary"><Bot className="h-5 w-5 text-primary-foreground" /></div>
            <span className="text-xl font-bold">AsaPhAI</span>
          </Link>
          <p className="text-sm text-muted-foreground mt-3">Welcome back</p>
        </div>
        <Card className="p-6">
          <div className="space-y-2 mb-4">
            <Button variant="secondary" className="w-full gap-2 cursor-pointer" onClick={() => handleOAuth("google")}>
              <svg className="h-4 w-4" viewBox="0 0 24 24"><path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
              Continue with Google
            </Button>
            <Button variant="secondary" className="w-full gap-2 cursor-pointer" onClick={() => handleOAuth("github")}><Code2 className="h-4 w-4" />Continue with GitHub</Button>
          </div>
          <div className="relative my-4"><div className="absolute inset-0 flex items-center"><div className="w-full border-t border-border" /></div><div className="relative flex justify-center text-xs text-muted-foreground"><span className="bg-card px-2">or continue with email</span></div></div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5"><Label htmlFor="email">Email</Label><Input id="email" type="email" placeholder="example@gmail.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required /></div>
            <div className="space-y-1.5">
              <div className="flex justify-between items-center"><Label htmlFor="password">Password</Label><Link to="/forgot-password" className="text-xs text-primary hover:underline cursor-pointer">Forgot password?</Link></div>
              <div className="relative">
                <Input id="password" type={showPass ? "text" : "password"} placeholder="••••••••" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
                <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground cursor-pointer" onClick={() => setShowPass(!showPass)}>{showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}</button>
              </div>
            </div>
            <Button type="submit" className="w-full cursor-pointer">Sign in</Button>
          </form>
        </Card>
        <p className="text-center text-sm text-muted-foreground mt-4">Don't have an account?{" "}<Link to="/signup" className="text-primary hover:underline cursor-pointer">Sign up</Link></p>
      </motion.div>
    </div>
  );
}
