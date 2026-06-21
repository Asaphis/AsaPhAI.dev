import { useState } from "react";
import { motion } from "motion/react";
import { Save, Camera } from "lucide-react";
import { Button } from "@/components/ui/button.tsx";
import { Input } from "@/components/ui/input.tsx";
import { Label } from "@/components/ui/label.tsx";
import { Card } from "@/components/ui/card.tsx";

// TODO: Replace with user data from your auth/profile API — GET /api/user/profile
const MOCK_USER = {
  name: "Alex Developer",
  email: "alex@example.com",
  bio: "Full-stack developer building with AI. Passionate about open-source and developer tooling.",
  avatar: "AD",
  joined: "January 2025",
  projects: 6,
};

export default function ProfilePage() {
  const [user, setUser] = useState(MOCK_USER);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    // TODO: Connect to your API — PATCH /api/user/profile with user data
    console.log("Save profile:", user);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="p-6 max-w-2xl mx-auto space-y-6">
      <motion.h1 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-2xl font-bold">Profile</motion.h1>
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
        <Card className="p-6">
          <div className="flex items-start gap-5">
            <div className="relative">
              <div className="h-20 w-20 rounded-full bg-primary/20 flex items-center justify-center text-2xl font-bold text-primary">{user.avatar}</div>
              <button className="absolute bottom-0 right-0 h-7 w-7 rounded-full bg-primary flex items-center justify-center cursor-pointer" onClick={() => { /* TODO: Connect to your file upload API for avatar */ console.log("Upload avatar"); }}><Camera className="h-3.5 w-3.5 text-primary-foreground" /></button>
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-semibold">{user.name}</h2>
              <p className="text-sm text-muted-foreground">{user.email}</p>
              <p className="text-sm text-muted-foreground mt-1">Joined {user.joined}</p>
              <div className="flex gap-4 mt-3"><div className="text-center"><div className="text-lg font-bold text-primary">{user.projects}</div><div className="text-xs text-muted-foreground">Projects</div></div></div>
            </div>
          </div>
        </Card>
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
        <Card className="p-6 space-y-4">
          <h3 className="font-semibold">Edit Profile</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5"><Label>Full Name</Label><Input value={user.name} onChange={(e) => setUser({ ...user, name: e.target.value })} placeholder="John Smith" /></div>
            <div className="space-y-1.5"><Label>Email</Label><Input type="email" value={user.email} onChange={(e) => setUser({ ...user, email: e.target.value })} placeholder="example@gmail.com" /></div>
          </div>
          <div className="space-y-1.5"><Label>Bio</Label><textarea rows={3} className="w-full rounded-md border border-input bg-input px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none" placeholder="Tell us about yourself..." value={user.bio} onChange={(e) => setUser({ ...user, bio: e.target.value })} /></div>
          <Button onClick={handleSave} className="gap-2 cursor-pointer"><Save className="h-4 w-4" />{saved ? "Saved!" : "Save Profile"}</Button>
        </Card>
      </motion.div>
    </div>
  );
}
