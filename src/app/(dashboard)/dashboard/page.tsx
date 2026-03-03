import { Card, CardContent } from "@/components/ui/Card";
import { MapPin, Star, Eye, Calendar } from "lucide-react";

export default function DashboardPage() {
  const stats = [
    { icon: MapPin, label: "My Villages", value: "0" },
    { icon: Star, label: "Reviews Given", value: "0" },
    { icon: Eye, label: "Profile Views", value: "0" },
    { icon: Calendar, label: "Events Attended", value: "0" },
  ];

  return (
    <div>
      <h1 className="font-serif text-3xl text-charcoal mb-2">Dashboard</h1>
      <p className="text-muted mb-8">Welcome to your eco-village dashboard.</p>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-lg bg-sage/20"><stat.icon className="w-5 h-5 text-leaf" /></div>
                <div>
                  <p className="text-2xl font-serif text-charcoal">{stat.value}</p>
                  <p className="text-sm text-muted">{stat.label}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
