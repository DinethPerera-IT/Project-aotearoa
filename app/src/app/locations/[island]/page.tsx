import { notFound } from "next/navigation";
import { PhotoGrid } from "@/components/PhotoGrid";
import { getPhotosByIsland } from "@/lib/content";

const VALID_ISLANDS = ["north-island", "south-island"] as const;
type Island = (typeof VALID_ISLANDS)[number];

export function generateStaticParams() {
  return VALID_ISLANDS.map((island) => ({ island }));
}

export default async function IslandPage({ params }: { params: Promise<{ island: string }> }) {
  const { island } = await params;
  if (!VALID_ISLANDS.includes(island as Island)) notFound();

  const photos = getPhotosByIsland(island as Island);
  const title = island === "north-island" ? "North Island" : "South Island";

  return (
    <section className="px-6 py-32 pt-40">
      <div className="mx-auto max-w-[var(--container-wide)]">
        <h1 className="font-display text-[var(--text-2xl)] mb-12">{title}</h1>
        {photos.length ? <PhotoGrid photos={photos} /> : <p className="text-[var(--color-text-muted)]">No photographs added yet.</p>}
      </div>
    </section>
  );
}
