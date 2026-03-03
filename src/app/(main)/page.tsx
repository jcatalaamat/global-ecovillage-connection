import { Container } from "@/components/layout/Container";
import EcoMap from "@/components/map/EcoMap";
import { Button } from "@/components/ui/Button";
import { MapPin, Users, Globe, Leaf } from "lucide-react";
import Link from "next/link";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[70vh] min-h-[500px]">
        <EcoMap className="absolute inset-0 z-0" />
        <div className="absolute inset-0 bg-gradient-to-t from-sand/90 via-sand/40 to-transparent z-10" />
        <div className="relative z-20 flex flex-col items-center justify-end h-full pb-16 text-center px-4">
          <h1 className="font-serif text-4xl md:text-6xl text-charcoal mb-4">
            Discover Regenerative<br />Communities Worldwide
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mb-8">
            Connect with eco-villages, learn sustainable practices, and find your community on the global map.
          </p>
          <div className="flex gap-4">
            <Link href="/villages"><Button size="lg">Explore Villages</Button></Link>
            <Link href="/submit"><Button variant="outline" size="lg">Add Your Village</Button></Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-sand-dark">
        <Container>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { icon: MapPin, label: "Eco-Villages", value: "200+" },
              { icon: Globe, label: "Countries", value: "45+" },
              { icon: Users, label: "Community Members", value: "5,000+" },
              { icon: Leaf, label: "Practices Shared", value: "24" },
            ].map((stat) => (
              <div key={stat.label}>
                <stat.icon className="w-8 h-8 text-leaf mx-auto mb-2" />
                <div className="font-serif text-3xl text-charcoal">{stat.value}</div>
                <div className="text-sm text-muted">{stat.label}</div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-20">
        <Container>
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-serif text-3xl md:text-4xl text-charcoal mb-4">Share Your Village with the World</h2>
            <p className="text-muted mb-8">Join our growing network of regenerative communities. Submit your eco-village and connect with travelers, volunteers, and fellow visionaries.</p>
            <Link href="/submit"><Button size="lg">Submit Your Village</Button></Link>
          </div>
        </Container>
      </section>
    </>
  );
}
