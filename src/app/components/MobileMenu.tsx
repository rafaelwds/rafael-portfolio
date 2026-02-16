"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

type NavItem = { label: string; href: string };

const items: NavItem[] = [
  { label: "Sobre", href: "#sobre" },
  { label: "Skills", href: "#skills" },
  { label: "Experiência", href: "#experiencia" },
  { label: "Projetos", href: "#projetos" },
  { label: "Contato", href: "#contato" },
];

function scrollToHash(href: string) {
  const id = href.replace("#", "");
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
  history.replaceState(null, "", href);
}

export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const portalTarget = typeof document !== "undefined" ? document.body : null;

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  // trava scroll
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {/* Botão */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Fechar menu" : "Abrir menu"}
        className="md:hidden relative inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-black border border-white/15 shadow-[0_12px_30px_rgba(0,0,0,0.55)]"
      >
        <span className="flex items-center gap-[6px] font-mono leading-none">
          {/* { esquerda */}
          <span className="text-white text-[16px] select-none animate-braceIdleL">
            {"{"}
          </span>

          {/* hambúrguer */}
          <span className="relative flex h-4 w-2 flex-col items-center justify-center gap-[4px]">
            <span className="h-[2px] w-3.5 rounded-full bg-[rgb(var(--green))] shadow-[0_0_10px_rgba(var(--green),0.35)]" />
            <span className="h-[2px] w-3.5 rounded-full bg-[rgb(var(--green))] shadow-[0_0_10px_rgba(var(--green),0.35)]" />
            <span className="h-[2px] w-3.5 rounded-full bg-[rgb(var(--green))] shadow-[0_0_10px_rgba(var(--green),0.35)]" />
          </span>

          {/* } direita */}
          <span className="text-white text-[16px] select-none animate-braceIdleR">
            {"}"}
          </span>
        </span>
      </button>

      {/* Portal (fica acima de tudo) */}
      {portalTarget &&
        createPortal(
          <div
            className={[
              "fixed inset-0 z-[9999] md:hidden",
              open ? "pointer-events-auto" : "pointer-events-none",
            ].join(" ")}
          >
            {/* Overlay SUPER forte */}
            <div
              onClick={() => setOpen(false)}
              className={[
                "absolute inset-0 bg-black/95 transition-opacity",
                open ? "opacity-100" : "opacity-0",
              ].join(" ")}
            />

            {/* Drawer sólido (SEM blur) */}
            <aside
              className={[
                "absolute right-0 top-0 h-full w-[86%] max-w-[360px] p-5",
                "bg-[#050505] border-l border-white/10",
                "shadow-[0_0_0_1px_rgba(255,255,255,0.05),-20px_0_80px_rgba(0,0,0,0.55)]",
                "transition-transform duration-300 will-change-transform",
                open ? "translate-x-0" : "translate-x-full",
              ].join(" ")}
            >
              <div className="flex items-center justify-between">
                <div className="font-semibold text-white/90">
                  Rafael Fernando
                  <span className="text-[rgb(var(--green))]">.</span>
                </div>

                <button
                  onClick={() => setOpen(false)}
                  className="rounded-lg border border-white/15 bg-white/8 px-3 py-2 text-white/85 hover:border-white/25"
                >
                  Fechar
                </button>
              </div>

              <div className="mt-6 space-y-2">
                {items.map((it) => (
                  <button
                    key={it.href}
                    onClick={() => {
                      setOpen(false);
                      setTimeout(() => scrollToHash(it.href), 60);
                    }}
                    className="w-full rounded-xl border border-white/15 bg-white/8 px-4 py-3 text-left
                               text-white/90 hover:border-[rgba(var(--green),0.45)]
                               hover:shadow-[0_0_0_1px_rgba(var(--green),0.18)]
                               transition"
                  >
                    <span className="flex items-center justify-between">
                      <span>{it.label}</span>
                      <span className="text-white/45">↗</span>
                    </span>
                  </button>
                ))}
              </div>

              <div className="mt-6 rounded-2xl border border-white/12 bg-white/8 p-4">
                <div className="text-xs text-white/55">Contato rápido</div>
                <a
                  href="#contato"
                  onClick={(e) => {
                    e.preventDefault();
                    setOpen(false);
                    setTimeout(() => scrollToHash("#contato"), 60);
                  }}
                  className="mt-3 inline-flex w-full items-center justify-center rounded-xl
                             bg-[rgba(var(--green),0.14)] px-4 py-3 font-medium text-white
                             border border-[rgba(var(--green),0.30)]
                             hover:bg-[rgba(var(--green),0.20)]
                             transition"
                >
                  Vamos conversar
                </a>
              </div>
            </aside>
          </div>,
          portalTarget
        )}
    </>
  );
}
