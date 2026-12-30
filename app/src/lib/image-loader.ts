/** Points <Image> at the sizes made by scripts/images.mjs. */
export default function imageLoader({ src, width }: { src: string; width: number }): string {
  return `/_img${src.replace(/\.[a-z]+$/i, "")}-${width}.webp`;
}
