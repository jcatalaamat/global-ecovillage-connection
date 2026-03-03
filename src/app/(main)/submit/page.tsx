import { Container } from "@/components/layout/Container";
import { VillageSubmitForm } from "@/components/villages/VillageSubmitForm";

export default function SubmitPage() {
  return (
    <Container className="py-12 max-w-3xl">
      <div className="mb-8">
        <h1 className="font-serif text-4xl text-charcoal mb-2">Submit Your Village</h1>
        <p className="text-muted">Share your eco-village or regenerative community with the world. Our team will review your submission.</p>
      </div>
      <VillageSubmitForm />
    </Container>
  );
}
