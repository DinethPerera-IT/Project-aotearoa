export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--color-border)] px-6 py-16 mt-32">
      <div className="mx-auto max-w-[var(--container-content)] flex flex-col md:flex-row justify-between gap-8">
        <div>
          <p className="font-display text-[var(--text-lg)]">Aotearoa</p>
          <p className="text-[var(--text-sm)] text-[var(--color-text-muted)] mt-2 max-w-sm">
            Landscape photography of New Zealand — native forests, mountains, and mist.
          </p>
        </div>
        <div className="text-[var(--text-sm)] text-[var(--color-text-secondary)] space-y-2">
          <p>Contact</p>
          <p className="text-[var(--color-text-muted)]">Instagram: @project_aotearoa</p>
        </div>
      </div>
      <p className="text-[var(--text-xs)] text-[var(--color-text-muted)] mt-12">
        © {new Date().getFullYear()} Project Aotearoa. All rights reserved.
      </p>
    </footer>
  );
}
