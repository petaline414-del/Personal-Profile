import { projects } from "@/data/projects";

export default function Portfolio() {
  return (
    <section id="work" className="px-8 py-12 md:px-16">
      <h2 className="font-display text-4xl font-bold md:text-5xl">
        Selected <span className="font-hand text-accent">Work</span>
      </h2>
      <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
        {projects.map((p) => (
          <article key={p.title} className="flex flex-col border-t-2 border-ink pt-6">
            <h3 className="font-display text-xl font-bold text-ink">{p.title}</h3>
            <p className="mt-2 text-sm text-muted">
              {p.brand} · {p.role}
            </p>
            <p className="text-xs text-muted">{p.period}</p>
            <p className="mt-4 text-sm text-muted">{p.summary}</p>
            <ul className="mt-4 flex-1 space-y-2">
              {p.highlights.map((h) => (
                <li key={h} className="flex gap-2 text-sm text-muted">
                  <span className="mt-[7px] h-1.5 w-1.5 shrink-0 bg-accent" aria-hidden="true" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 self-start rounded-full bg-accent px-4 py-1.5 text-sm font-bold text-ink">
              {p.award}
            </p>
            {p.pdf && (
              <div className="mt-6 w-full">
                <iframe
                  src={p.pdf}
                  title={`${p.title} full PDF`}
                  className="h-[400px] w-full border border-ink/10"
                />
                <a
                  href={p.pdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block text-sm font-medium text-ink underline decoration-accent underline-offset-4 hover:text-accent"
                >
                  Open in new tab ↗
                </a>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
