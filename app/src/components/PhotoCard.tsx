import Image from "next/image";
import Link from "next/link";
import type { PhotoMetadata } from "@/types/photo";

export function PhotoCard({ photo }: { photo: PhotoMetadata }) {
  return (
    <Link
      href={`/photo/${photo.slug}`}
      className="group relative block aspect-[4/5] overflow-hidden rounded-[var(--radius-lg)] bg-[var(--color-surface)]"
    >
      <Image
        src={`/photos/${photo.slug}/thumbs/${photo.cover}`}
        alt={photo.title}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
        className="object-cover transition-transform duration-[var(--duration-slow)] ease-[var(--ease-out-expo)] group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 transition-opacity duration-[var(--duration-base)] group-hover:opacity-100" />
      <div className="absolute bottom-0 left-0 right-0 translate-y-3 p-5 opacity-0 transition-all duration-[var(--duration-base)] group-hover:translate-y-0 group-hover:opacity-100">
        <p className="font-display text-[var(--text-lg)] text-[var(--color-soft-white)]">{photo.title}</p>
        <p className="text-[var(--text-xs)] text-[var(--color-mist)]">{photo.location.name}</p>
      </div>
    </Link>
  );
}
