export const metadata = { title: "About" };

export default function AboutPage() {
  return (
    <section className="px-6 py-32 pt-40">
      <div className="mx-auto max-w-[var(--container-content)]">
        <h1 className="font-display text-[var(--text-2xl)] mb-6">About</h1>
        <p className="text-[var(--color-text-secondary)] text-[var(--text-lg)] leading-[var(--leading-relaxed)] max-w-2xl">
          Project Aotearoa is a personal photographic journey through New Zealand — native
          forests, mountains, and mist, captured in stillness. Follow along on Instagram
          @project_aotearoa.
        </p>
      </div>
    </section>
  );
}
