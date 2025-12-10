export function Footer() {
  return (
    <footer className="mt-16 border-t border-white/10 py-8">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 text-center text-xs uppercase tracking-[0.28em] text-slate-400/60 sm:flex-row sm:items-center sm:justify-between">
        <span>© {new Date().getFullYear()} Alex Rivera</span>
        <span>Crafted with React · Honoring Angular roots</span>
      </div>
    </footer>
  );
}
