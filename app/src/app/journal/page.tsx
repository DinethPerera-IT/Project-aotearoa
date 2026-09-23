export const metadata = { title: "Journal" };

/**
 * Stub route. Wiring plan (not yet implemented):
 * - Read `story.mdx` per photo via lib/content.ts (hasStory / getStoryPath)
 * - Render via next-mdx-remote
 * - List entries here sorted by dateTaken
 */
export default function JournalPage() {
  return (
    <section className="px-6 py-32 pt-40">
      <div className="mx-auto max-w-[var(--container-content)]">
        <h1 className="font-display text-[var(--text-2xl)] mb-4">Journal</h1>
        <p className="text-[var(--color-text-muted)]">Behind-the-shot stories are coming soon.</p>
      </div>
    </section>
  );
}
