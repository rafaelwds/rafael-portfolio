import { Badge } from "./components/Badge";
import { Card } from "./components/Card";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Section } from "./components/Section";
import { portfolio } from "./data/portfolio";

export default function Page() {
  return (
    <>
      <Header />

      {/* HERO */}
      <main>
        <div className="mx-auto w-full max-w-6xl px-5 pt-14 md:pt-20">
          <div className="grid gap-10 md:grid-cols-[1.2fr_0.8fr] items-start">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[rgb(var(--border))] bg-[rgba(255,255,255,0.03)] px-3 py-1 text-xs text-[rgb(var(--muted))]">
                <span className="h-2 w-2 rounded-full bg-[rgba(var(--green),0.95)] shadow-[0_0_18px_rgba(var(--green),0.35)]" />
                Disponível para conversar sobre vagas/consultoria
              </div>

              <h1 className="mt-5 text-4xl md:text-6xl font-semibold tracking-tight">
                {portfolio.name}
                <span className="text-[rgba(var(--green),0.95)]">.</span>
              </h1>

              <p className="mt-4 text-lg md:text-xl text-[rgb(var(--muted))] max-w-2xl">
                {portfolio.headline}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="#projetos"
                  className="rounded-xl border border-[rgb(var(--border))] bg-[rgba(255,255,255,0.02)] px-5 py-3 text-sm font-semibold text-[rgb(var(--fg))] hover:border-[rgba(var(--green),0.45)] transition-colors"
                >
                  Ver projetos
                </a>
                <a
                  href="#contato"
                  className="rounded-xl border border-[rgb(var(--border))] bg-[rgba(255,255,255,0.02)] px-5 py-3 text-sm font-semibold text-[rgb(var(--fg))] hover:border-[rgba(var(--green),0.45)] transition-colors"
                >
                  Contato
                </a>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {portfolio.highlights.map((h) => (
                  <Badge key={h}>{h}</Badge>
                ))}
              </div>
            </div>

            <Card>
              <p className="text-sm text-[rgb(var(--muted))]">
                Stack principal
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {[
                  "React Native",
                  "Expo",
                  "TypeScript",
                  "Redux Toolkit",
                  "Saga",
                  "CI/CD",
                ].map((s) => (
                  <span
                    key={s}
                    className="rounded-lg border border-[rgb(var(--border))] bg-[rgba(255,255,255,0.02)] px-3 py-2 text-sm"
                  >
                    {s}
                  </span>
                ))}
              </div>

              <div className="mt-6 grid gap-3">
                <a
                  className="rounded-xl border border-[rgb(var(--border))] bg-[rgba(255,255,255,0.02)] px-4 py-3 text-sm hover:border-[rgba(var(--green),0.45)] transition-colors"
                  href={portfolio.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn →
                </a>
                <a
                  className="rounded-xl border border-[rgb(var(--border))] bg-[rgba(255,255,255,0.02)] px-4 py-3 text-sm hover:border-[rgba(var(--green),0.45)] transition-colors"
                  href={portfolio.links.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub →
                </a>
              </div>
            </Card>
          </div>
        </div>

        {/* SOBRE */}
        <Section
          id="sobre"
          title="Sobre"
          subtitle="Foco em produto, arquitetura e performance — com pegada de dono e entrega real em produção."
        >
          <div className="grid gap-5 md:grid-cols-2">
            <Card>
              <h3 className="font-semibold">O que eu faço</h3>
              <p className="mt-3 text-[rgb(var(--muted))]">
                Eu desenho e implemento soluções mobile com React Native + Expo,
                cuidando de arquitetura, estado global, integrações e qualidade.
                Curto pensar no ciclo completo: do requisito até monitoramento e
                evolução.
              </p>
            </Card>

            <Card>
              <h3 className="font-semibold">Como eu trabalho</h3>
              <ul className="mt-3 space-y-2 text-[rgb(var(--muted))] list-disc pl-5">
                <li>Decisões técnicas claras (trade-offs, performance, DX).</li>
                <li>Rotina forte de code review e padronização de código.</li>
                <li>Automação (CI/CD) e observabilidade desde cedo.</li>
              </ul>
            </Card>
          </div>
        </Section>

        {/* SKILLS */}
        <Section
          id="skills"
          title="Skills"
          subtitle="Tecnologias e práticas que eu uso no dia a dia."
        >
          <div className="flex flex-wrap gap-2">
            {portfolio.skills.map((s) => (
              <Badge key={s}>{s}</Badge>
            ))}
          </div>
        </Section>

        {/* EXPERIÊNCIA */}
        <Section
          id="experiencia"
          title="Experiência"
          subtitle="Alguns pontos de impacto nas empresas/produtos que passei."
        >
          <div className="grid gap-5">
            {portfolio.experience.map((e) => (
              <Card key={e.company}>
                <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-2">
                  <h3 className="text-lg font-semibold">
                    {e.title} ·{" "}
                    <span className="text-[rgba(var(--green),0.95)]">
                      {e.company}
                    </span>
                  </h3>
                  <span className="text-sm text-[rgb(var(--muted))]">
                    {e.period}
                  </span>
                </div>
                <ul className="mt-4 space-y-2 text-[rgb(var(--muted))] list-disc pl-5">
                  {e.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </Section>

        {/* PROJETOS */}
        <Section
          id="projetos"
          title="Projetos"
          subtitle="Seleção do tipo de trabalho que eu faço (arquitetura, integrações, estabilidade e performance)."
        >
          <div className="grid gap-5 md:grid-cols-2">
            {portfolio.projects.map((p) => (
              <Card key={p.name}>
                <h3 className="text-lg font-semibold">{p.name}</h3>
                <p className="mt-3 text-[rgb(var(--muted))]">{p.description}</p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <Badge key={t}>{t}</Badge>
                  ))}
                </div>

                <a
                  href={p.href}
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[rgba(var(--green),0.95)] hover:opacity-90"
                >
                  {p.linkLabel} <span aria-hidden>→</span>
                </a>
              </Card>
            ))}
          </div>
        </Section>

        {/* CONTATO */}
        <Section
          id="contato"
          title="Contato"
          subtitle="Me chama e eu respondo rápido. Pode ser vaga, consultoria, projeto ou troca técnica."
        >
          <Card>
            <div className="grid gap-4 md:grid-cols-3">
              <a
                className="rounded-xl border border-[rgb(var(--border))] bg-[rgba(255,255,255,0.02)] px-4 py-4 hover:border-[rgba(var(--green),0.45)] transition-colors"
                href={`mailto:${portfolio.links.email}`}
              >
                <div className="text-sm text-[rgb(var(--muted))]">Email</div>
                <div className="mt-1 font-semibold">
                  {portfolio.links.email}
                </div>
              </a>

              <a
                className="rounded-xl border border-[rgb(var(--border))] bg-[rgba(255,255,255,0.02)] px-4 py-4 hover:border-[rgba(var(--green),0.45)] transition-colors"
                href={portfolio.links.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                <div className="text-sm text-[rgb(var(--muted))]">LinkedIn</div>
                <div className="mt-1 font-semibold">Abrir perfil →</div>
              </a>

              <a
                className="rounded-xl border border-[rgb(var(--border))] bg-[rgba(255,255,255,0.02)] px-4 py-4 hover:border-[rgba(var(--green),0.45)] transition-colors"
                href={portfolio.links.github}
                target="_blank"
                rel="noreferrer"
              >
                <div className="text-sm text-[rgb(var(--muted))]">GitHub</div>
                <div className="mt-1 font-semibold">Ver repositórios →</div>
              </a>
            </div>
          </Card>
        </Section>
      </main>
      {/* ✅ CTA fixo no mobile (coloque aqui, antes do Footer) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 border-t border-white/10 bg-black/70 backdrop-blur">
        <div className="mx-auto max-w-6xl px-4 py-3">
          <a
            href="#contato"
            className="flex w-full items-center justify-center rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-medium text-white
                       shadow-[0_10px_30px_rgba(0,0,0,0.45)]
                       hover:border-white/25"
          >
            Vamos conversar
          </a>
        </div>
      </div>

      <Footer />
    </>
  );
}
