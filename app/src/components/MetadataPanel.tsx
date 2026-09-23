import type { PhotoMetadata } from "@/types/photo";

function Row({ label, value }: { label: string; value?: string | number | null }) {
  if (value === null || value === undefined || value === "") return null;
  return (
    <div className="flex justify-between border-b border-[var(--color-border)] py-2">
      <span className="text-[var(--text-xs)] uppercase tracking-wide text-[var(--color-text-muted)]">{label}</span>
      <span className="text-[var(--text-sm)] text-[var(--color-text-primary)]">{value}</span>
    </div>
  );
}

export function MetadataPanel({ photo }: { photo: PhotoMetadata }) {
  return (
    <div className="glass rounded-[var(--radius-lg)] p-6">
      <h3 className="font-display text-[var(--text-lg)] mb-4">Details</h3>
      <Row label="Location" value={photo.location.name} />
      <Row label="Region" value={photo.location.region} />
      <Row label="Camera" value={photo.camera.model} />
      <Row label="Lens" value={photo.camera.lens} />
      <Row label="Aperture" value={photo.camera.aperture} />
      <Row label="Shutter" value={photo.camera.shutterSpeed} />
      <Row label="ISO" value={photo.camera.iso} />
      <Row label="Focal length" value={photo.camera.focalLength} />
      <Row label="Date taken" value={photo.dateTaken} />
      <Row label="Season" value={photo.season} />
      <Row label="Weather" value={photo.weather} />
    </div>
  );
}
