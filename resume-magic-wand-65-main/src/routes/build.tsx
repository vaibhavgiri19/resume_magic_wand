import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { Plus, Trash2, Printer, Mail, Phone, MapPin, Globe } from "lucide-react";

export const Route = createFileRoute("/build")({
  head: () => ({
    meta: [
      { title: "Build Resume — Resumely" },
      { name: "description", content: "Build a clean, ATS-friendly resume with a live preview. Print or save as PDF." },
    ],
  }),
  component: BuildPage,
});

interface ExperienceItem { id: string; role: string; company: string; period: string; bullets: string }
interface EducationItem { id: string; degree: string; school: string; period: string }

const uid = () => Math.random().toString(36).slice(2, 9);

export default function BuildPage() {
  const [name, setName] = useState("Alex Morgan");
  const [title, setTitle] = useState("Senior Product Designer");
  const [email, setEmail] = useState("alex@morgan.design");
  const [phone, setPhone] = useState("(555) 209-1183");
  const [location, setLocation] = useState("Brooklyn, NY");
  const [website, setWebsite] = useState("morgan.design");
  const [summary, setSummary] = useState(
    "Product designer with 8+ years shipping consumer and B2B products. Led design for two zero-to-one launches and grew a team from 2 to 9 designers."
  );
  const [skills, setSkills] = useState("Figma, Design Systems, User Research, Prototyping, Accessibility, Design Ops");
  const [experience, setExperience] = useState<ExperienceItem[]>([
    {
      id: uid(),
      role: "Lead Product Designer",
      company: "Northwind",
      period: "2022 — Present",
      bullets:
        "Owned end-to-end design for the analytics suite, lifting weekly active users by 41%.\nBuilt a token-based design system adopted by 6 product teams.\nMentored 4 designers and ran a weekly critique program.",
    },
    {
      id: uid(),
      role: "Senior Designer",
      company: "Lumen Co.",
      period: "2018 — 2022",
      bullets:
        "Redesigned onboarding flow, increasing activation by 28%.\nShipped accessibility overhaul to WCAG AA across 30+ screens.",
    },
  ]);
  const [education, setEducation] = useState<EducationItem[]>([
    { id: uid(), degree: "B.F.A., Graphic Design", school: "Rhode Island School of Design", period: "2013 — 2017" },
  ]);

  const addExp = () => setExperience((e) => [...e, { id: uid(), role: "", company: "", period: "", bullets: "" }]);
  const rmExp = (id: string) => setExperience((e) => e.filter((x) => x.id !== id));
  const addEdu = () => setEducation((e) => [...e, { id: uid(), degree: "", school: "", period: "" }]);
  const rmEdu = (id: string) => setEducation((e) => e.filter((x) => x.id !== id));

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="mx-auto max-w-7xl px-6 py-12">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 no-print">
          <div>
            <h1 className="font-serif text-4xl font-bold tracking-tight">Build your resume</h1>
            <p className="mt-2 text-muted-foreground">Edit on the left, preview on the right. Print or save as PDF when ready.</p>
          </div>
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-lg bg-gradient-primary px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-elegant transition-transform hover:-translate-y-0.5"
          >
            <Printer className="h-4 w-4" /> Print / Save PDF
          </button>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Editor */}
          <div className="space-y-6 no-print">
            <Section title="Basics">
              <Grid2>
                <Field label="Full name" value={name} onChange={setName} />
                <Field label="Title" value={title} onChange={setTitle} />
                <Field label="Email" value={email} onChange={setEmail} />
                <Field label="Phone" value={phone} onChange={setPhone} />
                <Field label="Location" value={location} onChange={setLocation} />
                <Field label="Website" value={website} onChange={setWebsite} />
              </Grid2>
            </Section>

            <Section title="Summary">
              <TextArea value={summary} onChange={setSummary} rows={4} />
            </Section>

            <Section
              title="Experience"
              action={
                <button onClick={addExp} className="inline-flex items-center gap-1.5 rounded-md border border-border bg-secondary px-2.5 py-1.5 text-xs font-medium hover:bg-accent">
                  <Plus className="h-3.5 w-3.5" /> Add role
                </button>
              }
            >
              <div className="space-y-4">
                {experience.map((x) => (
                  <div key={x.id} className="rounded-lg border border-border bg-secondary/30 p-4">
                    <div className="flex justify-end">
                      <button onClick={() => rmExp(x.id)} className="text-muted-foreground hover:text-destructive" aria-label="Remove role">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <Grid2>
                      <Field label="Role" value={x.role} onChange={(v) => setExperience((es) => es.map((e) => e.id === x.id ? { ...e, role: v } : e))} />
                      <Field label="Company" value={x.company} onChange={(v) => setExperience((es) => es.map((e) => e.id === x.id ? { ...e, company: v } : e))} />
                      <Field label="Period" value={x.period} onChange={(v) => setExperience((es) => es.map((e) => e.id === x.id ? { ...e, period: v } : e))} />
                    </Grid2>
                    <div className="mt-3">
                      <Label>Bullets (one per line)</Label>
                      <TextArea
                        value={x.bullets}
                        onChange={(v) => setExperience((es) => es.map((e) => e.id === x.id ? { ...e, bullets: v } : e))}
                        rows={4}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Section>

            <Section
              title="Education"
              action={
                <button onClick={addEdu} className="inline-flex items-center gap-1.5 rounded-md border border-border bg-secondary px-2.5 py-1.5 text-xs font-medium hover:bg-accent">
                  <Plus className="h-3.5 w-3.5" /> Add
                </button>
              }
            >
              <div className="space-y-4">
                {education.map((x) => (
                  <div key={x.id} className="rounded-lg border border-border bg-secondary/30 p-4">
                    <div className="flex justify-end">
                      <button onClick={() => rmEdu(x.id)} className="text-muted-foreground hover:text-destructive" aria-label="Remove">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <Grid2>
                      <Field label="Degree" value={x.degree} onChange={(v) => setEducation((es) => es.map((e) => e.id === x.id ? { ...e, degree: v } : e))} />
                      <Field label="School" value={x.school} onChange={(v) => setEducation((es) => es.map((e) => e.id === x.id ? { ...e, school: v } : e))} />
                      <Field label="Period" value={x.period} onChange={(v) => setEducation((es) => es.map((e) => e.id === x.id ? { ...e, period: v } : e))} />
                    </Grid2>
                  </div>
                ))}
              </div>
            </Section>

            <Section title="Skills">
              <TextArea value={skills} onChange={setSkills} rows={2} />
              <p className="mt-1 text-xs text-muted-foreground">Comma-separated.</p>
            </Section>
          </div>

          {/* Preview */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="print-page mx-auto max-w-[640px] rounded-2xl border border-border bg-card p-10 shadow-elegant">
              <header className="border-b border-border pb-5">
                <h2 className="font-serif text-3xl font-bold tracking-tight">{name || "Your name"}</h2>
                <p className="mt-1 text-base text-primary">{title}</p>
                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                  {email && <span className="inline-flex items-center gap-1.5"><Mail className="h-3 w-3" />{email}</span>}
                  {phone && <span className="inline-flex items-center gap-1.5"><Phone className="h-3 w-3" />{phone}</span>}
                  {location && <span className="inline-flex items-center gap-1.5"><MapPin className="h-3 w-3" />{location}</span>}
                  {website && <span className="inline-flex items-center gap-1.5"><Globe className="h-3 w-3" />{website}</span>}
                </div>
              </header>

              {summary && (
                <PreviewSection title="Summary">
                  <p className="text-sm leading-relaxed text-foreground">{summary}</p>
                </PreviewSection>
              )}

              {experience.length > 0 && (
                <PreviewSection title="Experience">
                  <div className="space-y-4">
                    {experience.map((x) => (
                      <div key={x.id}>
                        <div className="flex items-baseline justify-between gap-3">
                          <h4 className="font-serif text-sm font-semibold">{x.role}{x.company ? ` · ${x.company}` : ""}</h4>
                          <span className="text-xs text-muted-foreground">{x.period}</span>
                        </div>
                        <ul className="mt-1.5 list-disc space-y-1 pl-4 text-sm text-foreground marker:text-primary">
                          {x.bullets.split("\n").filter(Boolean).map((b, i) => <li key={i}>{b}</li>)}
                        </ul>
                      </div>
                    ))}
                  </div>
                </PreviewSection>
              )}

              {education.length > 0 && (
                <PreviewSection title="Education">
                  <div className="space-y-2">
                    {education.map((x) => (
                      <div key={x.id} className="flex items-baseline justify-between gap-3">
                        <span className="text-sm"><strong className="font-serif font-semibold">{x.degree}</strong>{x.school ? ` · ${x.school}` : ""}</span>
                        <span className="text-xs text-muted-foreground">{x.period}</span>
                      </div>
                    ))}
                  </div>
                </PreviewSection>
              )}

              {skills.trim() && (
                <PreviewSection title="Skills">
                  <div className="flex flex-wrap gap-1.5">
                    {skills.split(",").map((s) => s.trim()).filter(Boolean).map((s) => (
                      <span key={s} className="rounded-md border border-border bg-secondary px-2 py-0.5 text-xs">{s}</span>
                    ))}
                  </div>
                </PreviewSection>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

function Section({ title, children, action }: { title: string; children: React.ReactNode; action?: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-serif text-lg font-semibold">{title}</h3>
        {action}
      </div>
      {children}
    </div>
  );
}

function Grid2({ children }: { children: React.ReactNode }) {
  return <div className="grid gap-3 sm:grid-cols-2">{children}</div>;
}

function Label({ children }: { children: React.ReactNode }) {
  return <span className="mb-1 block text-xs font-medium uppercase tracking-wider text-muted-foreground">{children}</span>;
}

function Field({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <label className="block">
      <Label>{label}</Label>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/30"
      />
    </label>
  );
}

function TextArea({ value, onChange, rows = 3 }: { value: string; onChange: (v: string) => void; rows?: number }) {
  return (
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      rows={rows}
      className="w-full resize-none rounded-md border border-input bg-background px-3 py-2 text-sm focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/30"
    />
  );
}

function PreviewSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-5">
      <h3 className="mb-2 font-serif text-xs font-bold uppercase tracking-[0.2em] text-primary">{title}</h3>
      {children}
    </section>
  );
}