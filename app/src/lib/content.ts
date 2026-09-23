import fs from "node:fs";
import path from "node:path";
import { PhotoMetadataSchema, type PhotoMetadata } from "@/types/photo";

const PHOTOS_DIR = path.join(process.cwd(), "content", "photos");

/**
 * All content reads funnel through this file. Nothing else in the app
 * should call `fs` directly — this is what lets the source (filesystem
 * now, a database or headless CMS later) be swapped without touching
 * any page or component.
 */

export function getAllPhotoSlugs(): string[] {
  if (!fs.existsSync(PHOTOS_DIR)) return [];
  return fs
    .readdirSync(PHOTOS_DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name);
}

export function getPhotoBySlug(slug: string): PhotoMetadata | null {
  const metadataPath = path.join(PHOTOS_DIR, slug, "metadata.json");
  if (!fs.existsSync(metadataPath)) return null;

  const raw = JSON.parse(fs.readFileSync(metadataPath, "utf-8"));
  const result = PhotoMetadataSchema.safeParse(raw);

  if (!result.success) {
    console.error(`Invalid metadata for photo "${slug}":`, result.error.format());
    return null;
  }
  return result.data;
}

export function getAllPhotos(): PhotoMetadata[] {
  return getAllPhotoSlugs()
    .map(getPhotoBySlug)
    .filter((p): p is PhotoMetadata => p !== null)
    .sort((a, b) => (b.dateTaken ?? "").localeCompare(a.dateTaken ?? ""));
}

export function getFeaturedPhotos(): PhotoMetadata[] {
  return getAllPhotos().filter((p) => p.featured);
}

export function getPhotosByIsland(island: "north-island" | "south-island"): PhotoMetadata[] {
  return getAllPhotos().filter((p) => p.location.island === island);
}

export function filterPhotosByCamera(filters: { make?: string; model?: string; lens?: string }): PhotoMetadata[] {
  return getAllPhotos().filter((p) => {
    if (filters.make && p.camera.make !== filters.make) return false;
    if (filters.model && p.camera.model !== filters.model) return false;
    if (filters.lens && p.camera.lens !== filters.lens) return false;
    return true;
  });
}

export function getPhotosByCollection(collection: string): PhotoMetadata[] {
  return getAllPhotos().filter((p) => p.collections.includes(collection));
}

export function hasStory(slug: string): boolean {
  return fs.existsSync(path.join(PHOTOS_DIR, slug, "story.mdx"));
}

export function getStoryPath(slug: string): string {
  return path.join(PHOTOS_DIR, slug, "story.mdx");
}
