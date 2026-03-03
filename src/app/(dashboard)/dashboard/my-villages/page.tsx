import { Card, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { MapPin, Plus } from "lucide-react";
import Link from "next/link";

export default function MyVillagesPage() {
  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-serif text-3xl text-charcoal mb-2">My Villages</h1>
          <p className="text-muted">Manage the eco-villages you&apos;ve submitted.</p>
        </div>
        <Link href="/submit"><Button><Plus className="w-4 h-4 mr-2" /> Add Village</Button></Link>
      </div>
      <Card>
        <CardContent className="py-12 text-center">
          <MapPin className="w-12 h-12 text-muted mx-auto mb-4" />
          <h3 className="font-serif text-xl text-charcoal mb-2">No villages yet</h3>
          <p className="text-muted mb-4">You haven&apos;t submitted any eco-villages. Share your community with the world!</p>
          <Link href="/submit"><Button>Submit a Village</Button></Link>
        </CardContent>
      </Card>
    </div>
  );
}
