import Link from "next/link";
import { ScrollReveal } from "@/components/ScrollReveal";

export const metadata = { title: "Locations" };

export default function LocationsPage() {
  return (
    <section className="px-6 py-32 pt-40">
      <div className="mx-auto max-w-[var(--container-content)]">
        <ScrollReveal>
          <h1 className="font-display text-[var(--text-2xl)] mb-4">Locations</h1>
          <p className="text-[var(--color-text-secondary)] max-w-xl mb-16">
            Explore photographs by island. An interactive map of exact locations is planned —
            this list view is the foundation it will sit alongside.
          </p>
        </ScrollReveal>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link href="/locations/north-island" className="glass rounded-[var(--radius-lg)] p-10 hover:border-[var(--color-border-strong)] transition-colors">
            <h2 className="font-display text-[var(--text-xl)]">North Island</h2>
          </Link>
          <Link href="/locations/south-island" className="glass rounded-[var(--radius-lg)] p-10 hover:border-[var(--color-border-strong)] transition-colors">
            <h2 className="font-display text-[var(--text-xl)]">South Island</h2>
          </Link>
        </div>
      </div>
    </section>
  );
}
