import type { PhotoMetadata } from "@/types/photo";
import { PhotoCard } from "@/components/PhotoCard";
import { ScrollReveal } from "@/components/ScrollReveal";

export function PhotoGrid({ photos }: { photos: PhotoMetadata[] }) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {photos.map((photo, i) => (
        <ScrollReveal key={photo.slug} delay={(i % 3) * 0.08}>
          <PhotoCard photo={photo} />
        </ScrollReveal>
      ))}
    </div>
  );
}
