import { notFound } from "next/navigation";
import Image from "next/image";
import { getAllPhotoSlugs, getPhotoBySlug } from "@/lib/content";
import { MetadataPanel } from "@/components/MetadataPanel";
import { ScrollReveal } from "@/components/ScrollReveal";

export function generateStaticParams() {
  return getAllPhotoSlugs().map((slug) => ({ slug }));
}

export default async function PhotoPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const photo = getPhotoBySlug(slug);
  if (!photo) notFound();

  return (
    <section className="pt-32 px-6 pb-32">
      <div className="mx-auto max-w-[var(--container-wide)]">
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[var(--radius-lg)] mb-12">
          <Image
            src={`/photos/${photo.slug}/gallery/${photo.cover}`}
            alt={photo.title}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-12">
          <ScrollReveal>
            <h1 className="font-display text-[var(--text-2xl)] mb-4">{photo.title}</h1>
            {photo.description && (
              <p className="text-[var(--color-text-secondary)] text-[var(--text-lg)] leading-[var(--leading-relaxed)]">
                {photo.description}
              </p>
            )}
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <MetadataPanel photo={photo} />
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
