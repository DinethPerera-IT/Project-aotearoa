import { PhotoGrid } from "@/components/PhotoGrid";
import { getPhotosByCollection } from "@/lib/content";

export const metadata = { title: "Collections" };

export default function CollectionsPage() {
  const featured = getPhotosByCollection("featured");
  return (
    <section className="px-6 py-32 pt-40">
      <div className="mx-auto max-w-[var(--container-wide)]">
        <h1 className="font-display text-[var(--text-2xl)] mb-12">Collections</h1>
        <h2 className="text-[var(--text-lg)] text-[var(--color-text-secondary)] mb-8">Featured</h2>
        <PhotoGrid photos={featured} />
      </div>
    </section>
  );
}
