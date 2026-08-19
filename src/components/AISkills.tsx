import { aiSkills, aiTools } from "@/data/skills";

export default function AISkills() {
  return (
    <section id="skills" className="px-8 py-12 md:px-16">
      <h2 className="font-display text-4xl font-bold md:text-5xl">
        AI &amp; <span className="font-hand text-accent">Skills</span>
      </h2>

      {/* Claude Code skills installed from GitHub */}
      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        {aiSkills.map((skill) => (
          <article key={skill.name} className="rounded-2xl border border-ink/10 bg-white p-6">
            <h3 className="font-display text-xl font-bold text-ink">{skill.name}</h3>
            <p className="mt-2 text-sm text-muted">{skill.description}</p>
          </article>
        ))}
      </div>

      {/* AI toolkit */}
      <h3 className="mt-12 font-display text-2xl font-bold">AI Toolkit</h3>
      <div className="mt-4 flex flex-wrap gap-3">
        {aiTools.map((tool) => (
          <span key={tool} className="rounded-full bg-accent px-5 py-2 text-sm font-bold text-ink">
            {tool}
          </span>
        ))}
      </div>

      {/* Personal note */}
      <p className="mt-12 font-hand text-3xl leading-snug text-accent md:text-4xl">
        This website was built with Claude Code, driven by the superpowers skills framework.
      </p>
    </section>
  );
}
