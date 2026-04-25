import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { ScanLine, PenLine, Target, Gauge, Sparkles, ArrowRight, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Resumely — Free Resume Analyzer & Builder" },
      { name: "description", content: "Instantly score your resume against any job description. ATS-friendly, no signup, no AI fluff — just clear, actionable feedback." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      {/* Hero */}
      <section className="bg-gradient-hero">
        <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-xs text-muted-foreground shadow-soft">
              <Sparkles className="h-3 w-3 text-primary" />
              Rule-based scoring · No signup · 100% private
            </div>
            <h1 className="font-serif text-5xl font-bold leading-[1.05] tracking-tight md:text-6xl">
              The resume check{" "}
              <span className="bg-gradient-primary bg-clip-text text-transparent">recruiters wish you'd run.</span>
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">
              Paste your resume, drop in a job description, and get an instant ATS score with concrete fixes — or build a clean resume from scratch.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/analyze"
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-elegant transition-transform hover:-translate-y-0.5"
              >
                Analyze my resume <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/build"
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-6 py-3 text-sm font-medium text-foreground shadow-soft transition-colors hover:bg-secondary"
              >
                Build from scratch
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { icon: Target, title: "ATS keyword match", desc: "Compare your resume against any job description and see which keywords you're missing." },
            { icon: Gauge, title: "6-category scoring", desc: "Verbs, metrics, length, structure, tone and ATS — each scored independently with fixes." },
            { icon: PenLine, title: "Clean builder", desc: "Form-based editor with live preview, print-ready output and zero design decisions to make." },
          ].map((f) => (
            <div key={f.title} className="rounded-2xl border border-border bg-card p-6 shadow-soft transition-shadow hover:shadow-elegant">
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="font-serif text-xl font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="border-t border-border bg-secondary/40">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="mb-12 max-w-2xl">
            <h2 className="font-serif text-3xl font-bold tracking-tight md:text-4xl">How it works</h2>
            <p className="mt-3 text-muted-foreground">Three steps. No accounts. Your text never leaves your browser.</p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {[
              { n: "01", icon: ScanLine, title: "Paste your resume", desc: "Drop in plain text from your existing CV." },
              { n: "02", icon: Target, title: "Add a job description", desc: "Optional — but enables ATS keyword matching." },
              { n: "03", icon: CheckCircle2, title: "Get your score", desc: "See category scores, missing keywords and fixes." },
            ].map((s) => (
              <div key={s.n} className="relative rounded-2xl border border-border bg-card p-6 shadow-soft">
                <div className="font-serif text-3xl font-bold text-primary/30">{s.n}</div>
                <s.icon className="mt-4 h-6 w-6 text-primary" />
                <h3 className="mt-3 font-serif text-lg font-semibold">{s.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-8 text-sm text-muted-foreground">
          <span>© {new Date().getFullYear()} Resumely</span>
          <span>Built with care.</span>
        </div>
      </footer>
    </div>
  );
}
