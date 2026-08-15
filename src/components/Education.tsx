import Image from "next/image";
import { educations } from "@/data/education";

const photos = [
  { src: "/images/education/education-1.jpg", alt: "Campus life 1" },
  { src: "/images/education/education-2.jpg", alt: "Campus life 2" },
  { src: "/images/education/education-3.jpg", alt: "Campus life 3" },
  { src: "/images/education/education-4.jpg", alt: "Campus life 4" },
  { src: "/images/education/education-5.jpg", alt: "Campus life 5" },
];

export default function Education() {
  return (
    <section id="education" className="px-8 py-24 md:px-16">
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

      <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-5">
        {photos.map((photo, i) => (
          <div
            key={photo.src}
            className={`relative h-48 overflow-hidden rounded-lg ${i % 2 === 1 ? "md:translate-y-6" : ""}`}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(max-width: 768px) 50vw, 20vw"
              className="object-cover"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
