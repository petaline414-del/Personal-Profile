import { educations } from "@/data/education";

export default function Education() {
  return (
    <section id="education" className="px-8 py-12 md:px-16">
      <h2 className="font-display text-4xl font-bold md:text-5xl">Education</h2>
      <div className="mt-10 space-y-8">
        {educations.map((e) => (
          <div key={e.school} className="border-l-4 border-accent pl-6">
            <h3 className="font-display text-2xl font-bold">{e.school}</h3>
            <p className="text-muted">{e.degree}</p>
            <p className="text-sm text-muted">{e.period}{e.gpa ? ` · ${e.gpa}` : ""}</p>
            {e.courses && (
              <p className="mt-2 text-sm text-muted">Courses: {e.courses.join(", ")}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
