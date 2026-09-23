import Image from "next/image";
import Link from "next/link";
import type { PhotoMetadata } from "@/types/photo";

/**
 * Multi-photo showcase grid for the top of the homepage. Reads from the
 * thumbs/ tier (see content architecture in the README) since grid
 * thumbnails don't need full-resolution images. Scales gracefully as
 * more photos are added — the first photo takes the larger featured
 * spot, everything else fills in around it.
 */
export function CollageGrid({ photos }: { photos: PhotoMetadata[] }) {
  return (
    <section className="px-6 pt-32 pb-8">
      <div className="mx-auto max-w-[var(--container-wide)]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[280px]">
          {photos.map((photo, i) => (
            <Link
              key={photo.slug}
              href={`/photo/${photo.slug}`}
              className={`group relative block overflow-hidden rounded-[var(--radius-lg)] bg-[var(--color-surface)] ${
                i === 0 ? "sm:col-span-2 sm:row-span-2 lg:col-span-2 lg:row-span-2" : ""
              }`}
            >
              <Image
                src={`/photos/${photo.slug}/thumbs/${photo.cover}`}
                alt={photo.title}
                fill
                priority={i === 0}
                sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
                className="object-cover transition-transform duration-[var(--duration-slow)] ease-[var(--ease-out-expo)] group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-[var(--duration-base)] group-hover:opacity-100" />
              <div className="absolute bottom-0 left-0 right-0 translate-y-2 p-4 opacity-0 transition-all duration-[var(--duration-base)] group-hover:translate-y-0 group-hover:opacity-100">
                <p className="font-display text-[var(--text-base)] text-[var(--color-soft-white)]">{photo.title}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
