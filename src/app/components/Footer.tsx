export function Footer() {
  return (
    <footer className="border-t border-[rgb(var(--border))]">
      <div className="mx-auto max-w-6xl px-5 py-10 text-sm text-[rgb(var(--muted))]">
        <p>© {new Date().getFullYear()} — Rafael Fernando · Mobile Engineer</p>
      </div>
    </footer>
  );
}
