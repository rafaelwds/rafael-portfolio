export function Card({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-[rgb(var(--border))] bg-[rgba(255,255,255,0.02)] p-5 md:p-6 shadow-[0_0_0_1px_rgba(0,0,0,0.2)]">
      {children}
    </div>
  );
}
