"use client";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { resourceCategories } from "@/lib/constants";
import { Loader2, CheckCircle } from "lucide-react";

export function ResourceForm() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [type, setType] = useState<"offering" | "requesting">("offering");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const res = await fetch("/api/resources", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, description, category, type }),
    });
    if (res.ok) setSuccess(true);
    setLoading(false);
  };

  if (success) {
    return (
      <div className="text-center py-8">
        <CheckCircle className="w-12 h-12 text-leaf mx-auto mb-3" />
        <h3 className="font-serif text-lg text-charcoal mb-1">Resource Posted!</h3>
        <p className="text-sm text-muted">Your resource has been shared with the community.</p>
        <Button variant="outline" className="mt-4" onClick={() => { setSuccess(false); setTitle(""); setDescription(""); }}>Post Another</Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-6 bg-white rounded-xl border border-border">
      <h3 className="font-serif text-lg text-charcoal">Share a Resource</h3>
      <div className="flex gap-2">
        {(["offering", "requesting"] as const).map((t) => (
          <button key={t} type="button" onClick={() => setType(t)}
            className={`px-4 py-2 rounded-lg text-sm capitalize transition-colors ${type === t ? "bg-leaf text-white" : "bg-gray-100 text-charcoal hover:bg-gray-200"}`}>
            {t}
          </button>
        ))}
      </div>
      <Input label="Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
      <div>
        <label className="block text-sm font-medium text-charcoal mb-1.5">Category</label>
        <select value={category} onChange={(e) => setCategory(e.target.value)} required
          className="w-full px-3 py-2 rounded-lg border border-border bg-white focus:outline-none focus:ring-2 focus:ring-leaf/20 focus:border-leaf text-sm">
          <option value="">Select category...</option>
          {resourceCategories.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
        </select>
      </div>
      <Textarea label="Description" value={description} onChange={(e) => setDescription(e.target.value)} rows={4} required />
      <Button type="submit" disabled={loading}>
        {loading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
        Post Resource
      </Button>
    </form>
  );
}
