"use client";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Rating } from "@/components/ui/Rating";
import { Loader2 } from "lucide-react";

interface Props {
  villageId: string;
  onSubmit: () => void;
}

export function ReviewForm({ villageId, onSubmit }: Props) {
  const [rating, setRating] = useState(0);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0) { setError("Please select a rating"); return; }
    setLoading(true);
    setError("");
    const res = await fetch("/api/reviews", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ village_id: villageId, rating, title, body }),
    });
    if (res.ok) { onSubmit(); setRating(0); setTitle(""); setBody(""); }
    else { const data = await res.json(); setError(data.error || "Failed to submit review"); }
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-6 bg-white rounded-xl border border-border">
      <h3 className="font-serif text-lg text-charcoal">Write a Review</h3>
      {error && <p className="text-sm text-red-600">{error}</p>}
      <div>
        <label className="block text-sm font-medium text-charcoal mb-1.5">Rating</label>
        <Rating value={rating} onChange={setRating} size="lg" />
      </div>
      <Input label="Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
      <Textarea label="Your Review" value={body} onChange={(e) => setBody(e.target.value)} rows={4} required />
      <Button type="submit" disabled={loading}>
        {loading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
        Submit Review
      </Button>
    </form>
  );
}
