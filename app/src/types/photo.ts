import { z } from "zod";

/**
 * Canonical schema for a single photograph's metadata.
 * Uses .nullish() (not .optional()) for fields that may be explicitly
 * `null` in a metadata.json placeholder, not just absent — EXIF/GPS data
 * is commonly written as `null` when unknown, rather than omitted. A
 * plain .optional() only accepts an absent field, not an explicit null,
 * which caused real validation failures during content entry.
 */
export const PhotoMetadataSchema = z.object({
  slug: z.string(),
  title: z.string(),
  description: z.string().nullish(),

  location: z.object({
    name: z.string(),
    region: z.string(),
    island: z.enum(["north-island", "south-island"]),
    coordinates: z
      .object({ lat: z.number(), lng: z.number() })
      .nullish(),
  }),

  camera: z
    .object({
      make: z.string().nullish(),
      model: z.string().nullish(),
      lens: z.string().nullish(),
      aperture: z.string().nullish(),
      iso: z.number().nullish(),
      shutterSpeed: z.string().nullish(),
      focalLength: z.string().nullish(),
    })
    .default({}),

  dateTaken: z.string().nullish(),
  season: z.enum(["summer", "autumn", "winter", "spring"]).nullish(),
  weather: z.string().nullish(),

  tags: z.array(z.string()).default([]),
  collections: z.array(z.string()).default([]),

  cover: z.string(),
  gallery: z.array(z.string()).default([]),

  featured: z.boolean().default(false),
  printAvailable: z.boolean().default(false),
});

export type PhotoMetadata = z.infer<typeof PhotoMetadataSchema>;
