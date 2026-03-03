"use client";
import { useState } from "react";
import { Card, CardHeader, CardContent } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

export default function SettingsPage() {
  const [name, setName] = useState("");
  const [bio, setBio] = useState("");

  return (
    <div>
      <h1 className="font-serif text-3xl text-charcoal mb-2">Settings</h1>
      <p className="text-muted mb-8">Manage your profile and preferences.</p>
      <Card className="max-w-2xl">
        <CardHeader>
          <h2 className="font-serif text-xl text-charcoal">Profile</h2>
        </CardHeader>
        <CardContent>
          <form className="space-y-4">
            <Input label="Display Name" value={name} onChange={(e) => setName(e.target.value)} />
            <div>
              <label className="block text-sm font-medium text-charcoal mb-1.5">Bio</label>
              <textarea
                className="w-full px-3 py-2 rounded-lg border border-border bg-white focus:outline-none focus:ring-2 focus:ring-leaf/20 focus:border-leaf resize-none"
                rows={4}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Tell us about yourself..."
              />
            </div>
            <Button type="submit">Save Changes</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
