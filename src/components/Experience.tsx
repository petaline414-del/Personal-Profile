import { experiences } from "@/data/experience";

export default function Experience() {
  return (
    <section id="experience" className="px-8 py-24 md:px-16">
      <h2 className="font-display text-4xl font-bold md:text-5xl">Experience</h2>
      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        {experiences.map((e) => (
          <article key={e.company} className="rounded-2xl border border-ink/10 bg-white p-6">
            <h3 className="font-display text-xl font-bold">{e.company}</h3>
            <p className="text-sm font-medium text-accent">{e.role}</p>
            <p className="text-xs text-muted">{e.period}</p>
            <ul className="mt-4 space-y-2 text-sm text-muted">
              {e.bullets.map((b) => <li key={b} className="list-inside list-disc">{b}</li>)}
            </ul>
            <div className="mt-4 flex flex-wrap gap-2">
              {e.tags.map((t) => (
                <span key={t} className="rounded bg-accent/20 px-2 py-1 text-xs font-bold">{t}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
