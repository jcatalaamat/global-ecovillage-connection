"use client";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/Card";
import { Logo } from "@/components/layout/Logo";
import { createClient } from "@/lib/supabase/client";
import Link from "next/link";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    const supabase = createClient();
    const { error: signUpError } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { name } },
    });
    if (signUpError) setError(signUpError.message);
    else setSuccess(true);
    setLoading(false);
  };

  if (success) {
    return (
      <Card className="w-full max-w-md text-center">
        <CardContent className="py-12">
          <h2 className="font-serif text-2xl text-charcoal mb-2">Check your email</h2>
          <p className="text-muted">We sent you a confirmation link. Please check your inbox.</p>
          <Link href="/login"><Button variant="outline" className="mt-6">Back to Login</Button></Link>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader className="text-center">
        <div className="flex justify-center mb-4"><Logo /></div>
        <h1 className="font-serif text-2xl text-charcoal">Create Account</h1>
        <p className="text-sm text-muted">Join the global eco-village community</p>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && <p className="text-sm text-red-600 bg-red-50 p-3 rounded-lg">{error}</p>}
          <Input label="Full Name" value={name} onChange={(e) => setName(e.target.value)} required />
          <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <Input label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={8} />
          <Button type="submit" className="w-full" disabled={loading}>{loading ? "Creating account..." : "Create Account"}</Button>
        </form>
      </CardContent>
      <CardFooter className="justify-center">
        <p className="text-sm text-muted">Already have an account? <Link href="/login" className="text-leaf hover:underline">Sign in</Link></p>
      </CardFooter>
    </Card>
  );
}
