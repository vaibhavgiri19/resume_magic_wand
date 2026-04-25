import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { ScoreRing } from "@/components/ScoreRing";
import { analyzeResume } from "@/lib/analyzer";
import { CheckCircle2, AlertCircle, Sparkles, Upload } from "lucide-react";

export const Route = createFileRoute("/analyze")({
  head: () => ({
    meta: [
      { title: "Analyze Resume — Resumely" },
      { name: "description", content: "Get an instant ATS score and concrete fixes for your resume in seconds." },
    ],
  }),
  component: AnalyzePage,
});

const SAMPLE_RESUME = `Jane Doe
jane.doe@email.com · (555) 123-4567 · San Francisco

SUMMARY
Senior software engineer with 7 years building scalable web platforms.

EXPERIENCE
Senior Engineer — Acme Corp (2021–present)
- Led migration of legacy monolith to microservices, reducing p95 latency by 38%.
- Built CI/CD pipeline that cut deploy time from 45 minutes to 6.
- Mentored 4 junior engineers and ran weekly architecture reviews.

Software Engineer — Beta Inc (2018–2021)
- Designed REST APIs serving 12M requests/day.
- Reduced AWS costs by $180k/year through rightsizing.

EDUCATION
B.S. Computer Science, UC Berkeley

SKILLS
TypeScript, React, Node.js, PostgreSQL, AWS, Docker, Kubernetes`;

export default function AnalyzePage() {
  const [resume, setResume] = useState("");
  const [jd, setJd] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const result = useMemo(() => (submitted && resume.trim() ? analyzeResume(resume, jd) : null), [submitted, resume, jd]);

  const onFile = async (file: File) => {
    const text = await file.text();
    setResume(text);
  };

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-6 py-12">
        <div className="mb-10">
          <h1 className="font-serif text-4xl font-bold tracking-tight">Analyze your resume</h1>
          <p className="mt-2 text-muted-foreground">Paste your resume text and (optionally) a job description for an ATS keyword check.</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
            <div className="mb-3 flex items-center justify-between">
              <label className="font-serif text-lg font-semibold">Your resume</label>
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-border bg-secondary px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-accent">
                <Upload className="h-3.5 w-3.5" /> Upload .txt
                <input
                  type="file"
                  accept=".txt,text/plain,.md"
                  className="hidden"
                  onChange={(e) => e.target.files?.[0] && onFile(e.target.files[0])}
                />
              </label>
            </div>
            <textarea
              value={resume}
              onChange={(e) => setResume(e.target.value)}
              placeholder="Paste your resume here..."
              className="h-72 w-full resize-none rounded-lg border border-input bg-background p-4 font-mono text-sm focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/30"
            />
            <button
              onClick={() => setResume(SAMPLE_RESUME)}
              className="mt-2 text-xs text-primary hover:underline"
            >
              Use a sample resume
            </button>
          </div>

          <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
            <label className="font-serif text-lg font-semibold">Job description <span className="text-xs font-normal text-muted-foreground">(optional)</span></label>
            <textarea
              value={jd}
              onChange={(e) => setJd(e.target.value)}
              placeholder="Paste the job description to enable ATS keyword matching..."
              className="mt-3 h-72 w-full resize-none rounded-lg border border-input bg-background p-4 font-mono text-sm focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/30"
            />
          </div>
        </div>

        <div className="mt-6 flex justify-center">
          <button
            onClick={() => setSubmitted(true)}
            disabled={!resume.trim()}
            className="inline-flex items-center gap-2 rounded-lg bg-gradient-primary px-8 py-3 text-sm font-medium text-primary-foreground shadow-elegant transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Sparkles className="h-4 w-4" /> Analyze resume
          </button>
        </div>

        {result && (
          <section className="mt-12 space-y-8">
            {/* Overall */}
            <div className="grid items-center gap-8 rounded-2xl border border-border bg-gradient-hero p-8 shadow-soft md:grid-cols-[auto_1fr]">
              <ScoreRing score={result.overallScore} />
              <div>
                <h2 className="font-serif text-2xl font-bold">Overall score</h2>
                <p className="mt-2 text-muted-foreground">
                  {result.overallScore >= 80
                    ? "Strong resume — small polish away from excellent."
                    : result.overallScore >= 60
                      ? "Solid foundation — a few targeted fixes will lift this significantly."
                      : "Needs work. Focus on the lowest-scoring categories first."}
                </p>
                <div className="mt-4 grid grid-cols-3 gap-4 text-sm">
                  <Stat label="Words" value={result.wordCount} />
                  <Stat label="Sections found" value={`${result.detectedSections.length}/7`} />
                  <Stat label="Keywords matched" value={result.matchedKeywords.length} />
                </div>
              </div>
            </div>

            {/* Categories */}
            <div className="grid gap-4 md:grid-cols-2">
              {result.categories.map((c) => (
                <div key={c.name} className="rounded-2xl border border-border bg-card p-6 shadow-soft">
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif text-lg font-semibold">{c.name}</h3>
                    <span className={`rounded-full px-2.5 py-0.5 text-sm font-semibold ${scorePill(c.score)}`}>{c.score}</span>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{c.summary}</p>
                  <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-secondary">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{ width: `${c.score}%`, background: scoreBar(c.score) }}
                    />
                  </div>
                  <ul className="mt-4 space-y-1.5 text-sm">
                    {c.wins.map((w, i) => (
                      <li key={`w${i}`} className="flex items-start gap-2 text-foreground">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 flex-none text-[var(--success)]" />
                        <span>{w}</span>
                      </li>
                    ))}
                    {c.issues.map((iss, i) => (
                      <li key={`i${i}`} className="flex items-start gap-2 text-muted-foreground">
                        <AlertCircle className="mt-0.5 h-4 w-4 flex-none text-[var(--warning)]" />
                        <span>{iss}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Keywords */}
            {jd.trim() && (
              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
                  <h3 className="font-serif text-lg font-semibold">Matched keywords</h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {result.matchedKeywords.length ? (
                      result.matchedKeywords.map((k) => (
                        <span key={k} className="rounded-full bg-[color-mix(in_oklab,var(--success)_15%,transparent)] px-2.5 py-1 text-xs font-medium text-foreground">
                          {k}
                        </span>
                      ))
                    ) : (
                      <span className="text-sm text-muted-foreground">No matches yet.</span>
                    )}
                  </div>
                </div>
                <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
                  <h3 className="font-serif text-lg font-semibold">Missing keywords</h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {result.missingKeywords.length ? (
                      result.missingKeywords.map((k) => (
                        <span key={k} className="rounded-full bg-[color-mix(in_oklab,var(--warning)_18%,transparent)] px-2.5 py-1 text-xs font-medium text-foreground">
                          {k}
                        </span>
                      ))
                    ) : (
                      <span className="text-sm text-muted-foreground">Nothing missing — nice work.</span>
                    )}
                  </div>
                </div>
              </div>
            )}
          </section>
        )}
      </main>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-lg border border-border bg-card/60 p-3">
      <div className="font-serif text-2xl font-bold">{value}</div>
      <div className="text-xs uppercase tracking-wider text-muted-foreground">{label}</div>
    </div>
  );
}

function scorePill(s: number) {
  if (s >= 80) return "bg-[color-mix(in_oklab,var(--success)_18%,transparent)] text-foreground";
  if (s >= 60) return "bg-[color-mix(in_oklab,var(--primary)_18%,transparent)] text-foreground";
  if (s >= 40) return "bg-[color-mix(in_oklab,var(--warning)_22%,transparent)] text-foreground";
  return "bg-[color-mix(in_oklab,var(--destructive)_18%,transparent)] text-foreground";
}

function scoreBar(s: number) {
  if (s >= 80) return "var(--success)";
  if (s >= 60) return "var(--primary)";
  if (s >= 40) return "var(--warning)";
  return "var(--destructive)";
}