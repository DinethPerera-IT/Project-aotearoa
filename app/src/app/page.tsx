import { CollageGrid } from "@/components/CollageGrid";
import { PhotoGrid } from "@/components/PhotoGrid";
import { ScrollReveal } from "@/components/ScrollReveal";
import { getFeaturedPhotos, getAllPhotos } from "@/lib/content";

export default function HomePage() {
  const featured = getFeaturedPhotos();
  const all = getAllPhotos();

  return (
    <>
      {all.length > 0 && <CollageGrid photos={all} />}

      <section className="px-6 py-24">
        <div className="mx-auto max-w-[var(--container-wide)]">
          <ScrollReveal>
            <h2 className="font-display text-[var(--text-2xl)] mb-12">Featured</h2>
          </ScrollReveal>
          <PhotoGrid photos={featured.length ? featured : all} />
        </div>
      </section>
    </>
  );
}
