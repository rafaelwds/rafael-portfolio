export function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-[rgb(var(--border))] bg-[rgba(255,255,255,0.03)] px-3 py-1 text-xs text-[rgb(var(--fg))]">
      {children}
    </span>
  );
}
