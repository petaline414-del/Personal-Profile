const highlights = ["Integrated Marketing", "KOL Marketing", "Marketing Trainee"];

export default function About() {
  return (
    <section id="about" className="px-8 py-24 md:px-16">
      <h2 className="font-display text-4xl font-bold md:text-5xl">
        About <span className="font-hand text-accent">Me</span>
      </h2>
      <p className="mt-6 max-w-2xl text-lg text-muted">
        A brand marketer focused on overseas markets — turning consumer insights
        into integrated campaigns and KOL strategies across consumer electronics
        and consumer brands.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        {highlights.map((h) => (
          <span key={h} className="rounded-full bg-accent px-4 py-2 text-sm font-bold text-ink">
            {h}
          </span>
        ))}
      </div>
    </section>
  );
}
