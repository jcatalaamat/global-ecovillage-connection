import Link from "next/link";
import { Logo } from "@/components/layout/Logo";
import { LayoutDashboard, MapPin, Settings, ArrowLeft } from "lucide-react";

const sidebarItems = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Overview" },
  { href: "/dashboard/my-villages", icon: MapPin, label: "My Villages" },
  { href: "/dashboard/settings", icon: Settings, label: "Settings" },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-sand-dark flex">
      <aside className="w-64 bg-white border-r border-border p-6 hidden md:block">
        <div className="mb-8"><Logo /></div>
        <nav className="space-y-1">
          {sidebarItems.map((item) => (
            <Link key={item.href} href={item.href} className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-gray-600 hover:bg-sand hover:text-charcoal transition-colors">
              <item.icon className="w-4 h-4" /> {item.label}
            </Link>
          ))}
        </nav>
        <div className="mt-8 pt-8 border-t border-border">
          <Link href="/" className="flex items-center gap-2 text-sm text-muted hover:text-charcoal">
            <ArrowLeft className="w-4 h-4" /> Back to site
          </Link>
        </div>
      </aside>
      <main className="flex-1 p-6 md:p-10">{children}</main>
    </div>
  );
}
