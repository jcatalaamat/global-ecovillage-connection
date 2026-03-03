import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { MapPin } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-sand flex items-center justify-center">
      <Container className="text-center">
        <MapPin className="w-16 h-16 text-sage mx-auto mb-6" />
        <h1 className="font-serif text-5xl text-charcoal mb-4">404</h1>
        <p className="text-xl text-muted mb-8">This village hasn&apos;t been discovered yet.</p>
        <Link href="/"><Button size="lg">Return Home</Button></Link>
      </Container>
    </div>
  );
}
