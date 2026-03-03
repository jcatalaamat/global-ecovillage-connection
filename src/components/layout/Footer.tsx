import Link from "next/link";
import { Leaf, Heart } from "lucide-react";
import { Container } from "./Container";

const footerLinks = {
  Explore: [{ label: "World Map", href: "/" }, { label: "Villages", href: "/villages" }, { label: "Travel Routes", href: "/routes" }, { label: "Events", href: "/events" }],
  Community: [{ label: "Blog", href: "/blog" }, { label: "Resources", href: "/resources" }, { label: "Ambassadors", href: "/ambassadors" }, { label: "Submit a Village", href: "/submit" }],
  About: [{ label: "Our Story", href: "#" }, { label: "Contact", href: "#" }, { label: "Privacy", href: "#" }, { label: "Terms", href: "#" }],
};

export function Footer() {
  return (
    <footer className="border-t border-border bg-sand-dark">
      <Container className="py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-leaf text-white"><Leaf className="h-4 w-4" /></div>
              <span className="font-serif text-base text-charcoal">Ecovillage Connection</span>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed">Connecting travelers, volunteers, and communities building a regenerative future. Born in Mazunte, Mexico.</p>
          </div>
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="font-medium text-sm text-charcoal mb-3">{title}</h3>
              <ul className="space-y-2">
                {links.map((link) => (<li key={link.href}><Link href={link.href} className="text-sm text-gray-500 hover:text-leaf transition-colors">{link.label}</Link></li>))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-10 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-gray-400">&copy; {new Date().getFullYear()} Global Ecovillage Connection</p>
          <p className="text-xs text-gray-400 flex items-center gap-1">Made with <Heart className="h-3 w-3 text-leaf" /> for the Earth</p>
        </div>
      </Container>
    </footer>
  );
}
